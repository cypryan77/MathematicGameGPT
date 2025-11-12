# MathematicGameGPT

A mathematical game powered by GPT-like logic that tests players' math skills through progressively challenging questions.

## Features

- **Progressive Difficulty**: Three difficulty levels (Easy, Medium, Hard) with varying complexity
- **Lives System**: Players start with 3 lives and lose one for each wrong answer
- **Score Tracking**: Track correct answers and compete for high scores
- **Win/Lose Conditions**: Win by scoring 7+ out of 10 questions, or lose by running out of lives
- **Question Variety**: Addition, subtraction, multiplication, and division problems
- **Reset & Restart**: Easy game reset and difficulty management

## Game Rules

1. **Objective**: Answer at least 7 out of 10 math questions correctly to win
2. **Lives**: Start with 3 lives, lose one for each incorrect answer
3. **Difficulty Levels**:
   - **Easy**: Numbers 1-10, addition and subtraction
   - **Medium**: Numbers 1-20, addition, subtraction, and multiplication
   - **Hard**: Numbers 1-50, all operations including division
4. **Game Over**: Lose all lives OR complete 10 questions with score < 7

## Installation

```bash
npm install
```

## Running the Game

```bash
# Start the interactive game
npm start

# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

## Testing

This project includes comprehensive end-to-end tests covering:

- **Game Initialization**: Startup, state management, and reset functionality
- **Core Gameplay**: Question generation, answer validation, score tracking
- **Win/Lose States**: All winning and losing scenarios
- **Edge Cases**: Error handling, input validation, boundary conditions
- **Complete User Journeys**: End-to-end game flows from start to completion

### Test Coverage

- **59 test cases** with **95.69% code coverage**
- **6 test suites** covering all game aspects
- **Unit, integration, and end-to-end tests**

## Project Structure

```
src/
├── game.js          # Core game logic and MathematicGameGPT class
├── index.js         # Main game runner and CLI interface
tests/
├── game-initialization.test.js      # Initialization and startup tests
├── gameplay-mechanics.test.js     # Core gameplay tests
├── win-lose-states.test.js        # Win/lose condition tests
├── game-reset-restart.test.js     # Reset and restart tests
├── edge-cases-error-handling.test.js # Edge cases and error handling
├── end-to-end-complete-flow.test.js # Complete user journey tests
├── manual-test-runner.js          # Manual testing script
└── TEST_DOCUMENTATION.md          # Comprehensive test documentation
```

## License

This project is licensed under CC0 1.0 Universal - see the LICENSE file for details.