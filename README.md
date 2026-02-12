# Guess the Number - Web Game

A simple, accessible web-based number guessing game built with vanilla HTML, CSS, and JavaScript.

## How to Run

1. Download all files (`index.html`, `styles.css`, `script.js`) to the same folder
2. Open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge)
3. No server or build tools required - runs directly from local files

## How to Play

- The game picks a random number within the range (default: 1-100)
- Enter your guess and click "Guess" or press Enter
- You have 10 attempts to find the number
- Use hints to help narrow down your search
- Your best score (fewest attempts) is saved locally

## Test Checklist

- [ ] App opens without console errors (check Developer Tools)
- [ ] Can guess a number and receive "too low" or "too high" feedback
- [ ] Guessing the correct number shows success message and ends game
- [ ] Running out of attempts shows game over message with the secret number
- [ ] "Get Hint" button provides helpful clues
- [ ] "New Game" button resets the game with a new secret number
- [ ] Changing range (e.g., 1-50) and clicking "Apply Range" starts new game
- [ ] Empty input shows validation error "Please enter a number"
- [ ] Number outside range shows validation error
- [ ] Duplicate guesses show "already guessed" error
- [ ] High score saves and persists after refreshing page
- [ ] Responsive layout works on mobile (320px) and desktop (1200px)
- [ ] Keyboard navigation works (Tab, Enter)
- [ ] Screen reader announces feedback correctly

## Change Range

- Use the Min/Max inputs at the top
- Enter new values (e.g., Min: 1, Max: 50)
- Click "Apply Range" to start a new game with the new range
- Attempts are automatically adjusted based on range size

## Features

- ✅ Semantic HTML with ARIA labels
- ✅ Mobile-responsive design (320px - 1200px)
- ✅ Keyboard accessible
- ✅ LocalStorage for high score persistence
- ✅ Form validation
- ✅ Guess history tracking
- ✅ Warmer/colder hints
- ✅ No console errors

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## File Structure

```
guess-the-number/
├── index.html       # Main HTML structure
├── styles.css       # Responsive styles and animations
├── script.js        # Game logic and event handlers
└── README.md        # This file
```

## Extensions to Try

1. **Animations**: Add CSS transitions when feedback changes (shake for wrong, bounce for correct)
2. **Sound Effects**: Add audio for correct/incorrect guesses using Web Audio API
3. **Difficulty Levels**: Add Easy/Medium/Hard buttons that adjust range and attempts
4. **Timer Mode**: Add a countdown timer for extra challenge
5. **Multiplayer**: Track scores for multiple players
6. **Dark Mode**: Add a theme toggle for dark/light mode

---

Made with ❤️ for learning web development
