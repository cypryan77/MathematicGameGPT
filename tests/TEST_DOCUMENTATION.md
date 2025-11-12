# MathematicGameGPT - End-to-End Test Documentation

## Overview

This document provides comprehensive documentation for the end-to-end tests of MathematicGameGPT, covering the complete user journey from game start to completion.

## Test Structure

The test suite is organized into the following categories:

### 1. Game Initialization and Startup (`game-initialization.test.js`)
- **Purpose**: Verify proper game initialization and startup procedures
- **Coverage**:
  - Default value initialization
  - Game state management
  - Reset functionality
  - Game statistics retrieval

### 2. Main Menu/Initial State (`game-initialization.test.js`)
- **Purpose**: Test main menu functionality and initial game state
- **Coverage**:
  - Game startup from menu
  - Difficulty settings
  - State validation
  - Error handling for invalid menu operations

### 3. Core Gameplay Mechanics (`gameplay-mechanics.test.js`)
- **Purpose**: Validate core game mechanics and question generation
- **Coverage**:
  - Math question generation for all difficulty levels
  - Answer validation (correct and incorrect)
  - Score and lives tracking
  - Input handling (whitespace, numeric conversion)
  - State transition validation

### 4. Win State and Conditions (`win-lose-states.test.js`)
- **Purpose**: Test winning scenarios and win condition validation
- **Coverage**:
  - Winning with minimum score (7/10)
  - Perfect score winning (10/10)
  - Winning with last answer wrong but sufficient score
  - Win state information accuracy

### 5. Lose State and Conditions (`win-lose-states.test.js`)
- **Purpose**: Test losing scenarios and lose condition validation
- **Coverage**:
  - Losing due to running out of lives
  - Losing due to insufficient score
  - Zero score scenarios
  - Lose state information accuracy

### 6. Game Reset and Restart Functionality (`game-reset-restart.test.js`)
- **Purpose**: Validate game reset and restart mechanisms
- **Coverage**:
  - Reset from all game states
  - Difficulty persistence after reset
  - Multiple reset scenarios
  - Quick restart after win/loss

### 7. Edge Cases and Error Handling (`edge-cases-error-handling.test.js`)
- **Purpose**: Test edge cases and robust error handling
- **Coverage**:
  - Invalid input handling (empty, null, undefined, special characters)
  - Large number handling
  - Negative and decimal answers
  - Boundary conditions in question generation
  - Rapid state changes
  - Division by zero prevention

### 8. End-to-End Complete Flow (`end-to-end-complete-flow.test.js`)
- **Purpose**: Comprehensive end-to-end testing of complete user journeys
- **Coverage**:
  - Complete winning journey
  - Complete losing journey
  - Play-reset-replay cycles
  - State transition validation
  - Difficulty impact on game flow
  - Error handling throughout game journey

## Test Scenarios

### Winning Paths Tested:
1. **Perfect Score**: Answer all 10 questions correctly
2. **Minimum Win**: Answer exactly 7 questions correctly
3. **Late Win**: Answer 7+ correctly with some wrong answers mixed in
4. **Last Question Wrong Win**: Win even with final answer incorrect

### Losing Paths Tested:
1. **No Lives**: Lose all 3 lives before completing questions
2. **Insufficient Score**: Complete all questions but score < 7
3. **Zero Score**: Answer all questions incorrectly
4. **Mixed Loss**: Some correct answers but not enough to win

### Edge Cases Tested:
1. **Input Validation**: Empty strings, null, undefined, special characters
2. **Number Handling**: Very large numbers, negative numbers, decimals
3. **State Transitions**: Invalid state changes and error handling
4. **Boundary Conditions**: Question generation limits and difficulty boundaries
5. **Rapid Operations**: Quick successive actions and state queries

## Game States Tested

| State | Description | Transitions Tested |
|-------|-------------|-------------------|
| MENU | Initial game state | → PLAYING, ← WIN/LOSE (via reset) |
| PLAYING | Active gameplay | → WIN, → LOSE, ← MENU (via reset) |
| WIN | Game won | → MENU (via reset) |
| LOSE | Game lost | → MENU (via reset) |

## Difficulty Levels Tested

| Level | Number Range | Operations | Tested Scenarios |
|-------|--------------|------------|------------------|
| Easy | 1-10 | +, - | Basic arithmetic, simple questions |
| Medium | 1-20 | +, -, * | Moderate complexity, multiplication |
| Hard | 1-50 | +, -, *, / | Complex arithmetic, division with clean results |

## Test Execution

### Running All Tests:
```bash
npm test
```

### Running Specific Test Files:
```bash
# Run initialization tests
npm test -- tests/game-initialization.test.js

# Run end-to-end tests
npm test -- tests/end-to-end-complete-flow.test.js

# Run all tests with coverage
npm run test:coverage
```

### Running Tests in Watch Mode:
```bash
npm run test:watch
```

## Validation Criteria

### Functional Validation:
- ✅ All game states properly initialized and managed
- ✅ Correct score and lives tracking throughout gameplay
- ✅ Proper win/lose condition evaluation
- ✅ Accurate question generation for all difficulty levels
- ✅ Robust input validation and error handling

### State Transition Validation:
- ✅ MENU → PLAYING (game start)
- ✅ PLAYING → WIN (sufficient score)
- ✅ PLAYING → LOSE (no lives or insufficient score)
- ✅ WIN/LOSE → MENU (reset)
- ✅ Invalid transitions properly rejected

### Edge Case Validation:
- ✅ Invalid inputs handled gracefully
- ✅ Boundary conditions respected
- ✅ Rapid operations handled correctly
- ✅ Error states properly managed

### Performance Validation:
- ✅ Tests complete within reasonable time
- ✅ Memory usage remains stable
- ✅ No memory leaks during extended play

## Test Results Summary

### Expected Results:
- **Total Tests**: 50+ test cases
- **Coverage**: 100% of game logic
- **Pass Rate**: 100% (all tests should pass)
- **Execution Time**: < 5 seconds

### Test Categories:
- **Unit Tests**: Individual method validation
- **Integration Tests**: Component interaction validation
- **End-to-End Tests**: Complete user journey validation

## Documentation of Test Scenarios

### Scenario 1: Perfect Game Flow
1. Initialize game in MENU state
2. Set difficulty to 'easy'
3. Start game (transition to PLAYING)
4. Answer all 10 questions correctly
5. Verify WIN state with score of 10/10
6. Reset game and return to MENU

### Scenario 2: Loss by Lives
1. Start game from MENU
2. Answer 3 questions incorrectly
3. Verify LOSE state with 0 lives
4. Verify proper error messages
5. Reset and restart functionality

### Scenario 3: Loss by Score
1. Start game and answer 5 questions correctly
2. Answer remaining 5 questions incorrectly
3. Verify LOSE state with score of 5/10
4. Verify insufficient score message

### Scenario 4: Edge Case Handling
1. Test various invalid inputs (empty, null, special chars)
2. Test boundary conditions in question generation
3. Test rapid state changes
4. Verify error handling throughout

## Maintenance and Updates

When adding new features:
1. Create corresponding test cases
2. Update this documentation
3. Ensure all existing tests continue to pass
4. Verify new edge cases are covered

When fixing bugs:
1. Add regression tests for the fix
2. Update documentation if behavior changes
3. Verify all tests pass after fix

## Conclusion

This comprehensive test suite ensures that MathematicGameGPT functions correctly across all scenarios, from basic gameplay to edge cases and error conditions. The tests provide confidence in the game's reliability, correctness, and user experience.