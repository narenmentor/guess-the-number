// ===== Game State =====
let secretNumber;
let minRange = 1;
let maxRange = 100;
let maxAttempts = 10;
let attemptsLeft;
let guessHistory = [];
let lastGuess = null;
let gameActive = true;

// ===== DOM Elements =====
const elements = {
    minRangeInput: document.getElementById('min-range'),
    maxRangeInput: document.getElementById('max-range'),
    applyRangeBtn: document.getElementById('apply-range'),
    currentRangeDisplay: document.getElementById('current-range'),
    attemptsLeftDisplay: document.getElementById('attempts-left'),
    highScoreDisplay: document.getElementById('high-score'),
    guessForm: document.getElementById('guess-form'),
    guessInput: document.getElementById('guess-input'),
    submitBtn: document.getElementById('submit-guess'),
    feedbackDiv: document.getElementById('feedback'),
    inputError: document.getElementById('input-error'),
    hintBtn: document.getElementById('hint-btn'),
    newGameBtn: document.getElementById('new-game-btn'),
    guessHistoryList: document.getElementById('guess-history')
};

// ===== Initialize Game =====
function initGame() {
    // Generate random secret number within range
    secretNumber = Math.floor(Math.random() * (maxRange - minRange + 1)) + minRange;
    attemptsLeft = maxAttempts;
    guessHistory = [];
    lastGuess = null;
    gameActive = true;
    
    // Update UI
    updateDisplay();
    clearFeedback();
    clearHistory();
    elements.guessInput.value = '';
    elements.guessInput.disabled = false;
    elements.submitBtn.disabled = false;
    elements.hintBtn.disabled = false;
    elements.inputError.textContent = '';
    
    // Set input min/max attributes
    elements.guessInput.min = minRange;
    elements.guessInput.max = maxRange;
    
    console.log(`Game started! Secret number: ${secretNumber} (Range: ${minRange}-${maxRange})`);
}

// ===== Update Display Functions =====
function updateDisplay() {
    elements.currentRangeDisplay.textContent = `${minRange} - ${maxRange}`;
    elements.attemptsLeftDisplay.textContent = attemptsLeft;
    displayHighScore();
}

function displayHighScore() {
    const highScore = localStorage.getItem('guessGameHighScore');
    elements.highScoreDisplay.textContent = highScore ? `${highScore} attempts` : '-';
}

function updateHighScore(attempts) {
    const currentHighScore = localStorage.getItem('guessGameHighScore');
    // Lower attempts = better score
    if (!currentHighScore || attempts < parseInt(currentHighScore)) {
        localStorage.setItem('guessGameHighScore', attempts.toString());
        displayHighScore();
        return true;
    }
    return false;
}

// ===== Feedback Functions =====
function showFeedback(message, type) {
    elements.feedbackDiv.textContent = message;
    elements.feedbackDiv.className = `feedback ${type}`;
}

function clearFeedback() {
    elements.feedbackDiv.textContent = '';
    elements.feedbackDiv.className = 'feedback';
}

// ===== History Functions =====
function addToHistory(guess) {
    guessHistory.push(guess);
    const li = document.createElement('li');
    li.textContent = guess;
    elements.guessHistoryList.appendChild(li);
}

function clearHistory() {
    elements.guessHistoryList.innerHTML = '';
}

// ===== Validation =====
function validateGuess(guess) {
    elements.inputError.textContent = '';
    
    if (guess === '') {
        elements.inputError.textContent = 'Please enter a number';
        return false;
    }
    
    const num = parseInt(guess);
    
    if (isNaN(num)) {
        elements.inputError.textContent = 'Please enter a valid number';
        return false;
    }
    
    if (num < minRange || num > maxRange) {
        elements.inputError.textContent = `Number must be between ${minRange} and ${maxRange}`;
        return false;
    }
    
    if (guessHistory.includes(num)) {
        elements.inputError.textContent = 'You already guessed this number!';
        return false;
    }
    
    return true;
}

// ===== Process Guess =====
function processGuess(guess) {
    const num = parseInt(guess);
    
    // Add to history
    addToHistory(num);
    attemptsLeft--;
    updateDisplay();
    
    // Check if correct
    if (num === secretNumber) {
        handleWin();
        return;
    }
    
    // Check if game over
    if (attemptsLeft === 0) {
        handleGameOver();
        return;
    }
    
    // Provide feedback
    if (num < secretNumber) {
        showFeedback(`📉 Too low! Try a higher number.`, 'too-low');
    } else {
        showFeedback(`📈 Too high! Try a lower number.`, 'too-high');
    }
    
    lastGuess = num;
    elements.guessInput.value = '';
    elements.guessInput.focus();
}

// ===== Win/Loss Handlers =====
function handleWin() {
    gameActive = false;
    const attemptsTaken = maxAttempts - attemptsLeft;
    
    let message = `🎉 Correct! You guessed it in ${attemptsTaken} attempt${attemptsTaken !== 1 ? 's' : ''}!`;
    
    const isNewHighScore = updateHighScore(attemptsTaken);
    if (isNewHighScore) {
        message += ' 🏆 New High Score!';
    }
    
    showFeedback(message, 'correct');
    endGame();
}

function handleGameOver() {
    gameActive = false;
    showFeedback(`😔 Game Over! The number was ${secretNumber}. Try again!`, 'game-over');
    endGame();
}

function endGame() {
    elements.guessInput.disabled = true;
    elements.submitBtn.disabled = true;
    elements.hintBtn.disabled = true;
}

// ===== Hint System =====
function provideHint() {
    if (!gameActive) {
        showFeedback('Start a new game to get hints!', 'hint');
        return;
    }
    
    if (lastGuess === null) {
        // First hint: narrow the range
        const mid = Math.floor((minRange + maxRange) / 2);
        if (secretNumber <= mid) {
            showFeedback(`💡 Hint: The number is in the lower half (${minRange}-${mid})`, 'hint');
        } else {
            showFeedback(`💡 Hint: The number is in the upper half (${mid + 1}-${maxRange})`, 'hint');
        }
    } else {
        // Warmer/Colder hint based on last guess
        const diff = Math.abs(secretNumber - lastGuess);
        const rangeSize = maxRange - minRange;
        
        if (diff <= rangeSize * 0.1) {
            showFeedback('💡 Hint: You\'re very close! 🔥', 'hint');
        } else if (diff <= rangeSize * 0.25) {
            showFeedback('💡 Hint: You\'re getting warmer!', 'hint');
        } else if (diff <= rangeSize * 0.5) {
            showFeedback('💡 Hint: You\'re lukewarm...', 'hint');
        } else {
            showFeedback('💡 Hint: You\'re pretty far! ❄️', 'hint');
        }
    }
}

// ===== Range Change Handler =====
function applyNewRange() {
    const newMin = parseInt(elements.minRangeInput.value);
    const newMax = parseInt(elements.maxRangeInput.value);
    
    // Validate range
    if (isNaN(newMin) || isNaN(newMax)) {
        alert('Please enter valid numbers for the range.');
        return;
    }
    
    if (newMin >= newMax) {
        alert('Minimum must be less than maximum!');
        return;
    }
    
    if (newMax - newMin < 1) {
        alert('Range must be at least 2 numbers wide.');
        return;
    }
    
    // Apply new range
    minRange = newMin;
    maxRange = newMax;
    
    // Adjust max attempts based on range size
    const rangeSize = maxRange - minRange + 1;
    maxAttempts = Math.max(5, Math.min(20, Math.ceil(Math.log2(rangeSize)) + 3));
    
    // Start new game
    initGame();
    showFeedback(`New range applied: ${minRange}-${maxRange}. Good luck!`, 'hint');
}

// ===== Event Listeners =====
elements.guessForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (!gameActive) return;
    
    const guess = elements.guessInput.value.trim();
    
    if (validateGuess(guess)) {
        processGuess(guess);
    }
});

elements.hintBtn.addEventListener('click', provideHint);

elements.newGameBtn.addEventListener('click', () => {
    initGame();
    showFeedback('New game started! Make your first guess.', 'hint');
});

elements.applyRangeBtn.addEventListener('click', applyNewRange);

// Allow Enter key on range inputs
elements.minRangeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        applyNewRange();
    }
});

elements.maxRangeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        applyNewRange();
    }
});

// Clear error on input
elements.guessInput.addEventListener('input', () => {
    elements.inputError.textContent = '';
});

// ===== Start Game on Load =====
window.addEventListener('DOMContentLoaded', () => {
    initGame();
    showFeedback('Welcome! Guess the secret number.', 'hint');
});
