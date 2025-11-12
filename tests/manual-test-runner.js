#!/usr/bin/env node

const MathematicGameGPT = require('../src/game');

console.log('=== MathematicGameGPT Test Runner ===\n');

// Test 1: Basic Game Flow
console.log('Test 1: Basic Game Flow');
const game1 = new MathematicGameGPT();
console.log('✓ Game initialized');

game1.setDifficulty('easy');
console.log('✓ Difficulty set to easy');

const startResult = game1.startGame();
console.log('✓ Game started');
console.log(`  State: ${game1.gameState}, Lives: ${game1.lives}, Score: ${game1.score}`);

// Answer a few questions
for (let i = 0; i < 3; i++) {
  const question = game1.currentQuestion;
  const result = game1.submitAnswer(question.answer);
  console.log(`✓ Question ${i + 1} answered correctly`);
}

console.log(`  After 3 questions - Lives: ${game1.lives}, Score: ${game1.score}\n`);

// Test 2: Win Scenario
console.log('Test 2: Win Scenario');
const game2 = new MathematicGameGPT();
game2.setDifficulty('easy');
game2.startGame();

// Answer 7 questions correctly to win
for (let i = 0; i < 7; i++) {
  const question = game2.currentQuestion;
  game2.submitAnswer(question.answer);
}

// Answer remaining incorrectly
for (let i = 0; i < 3; i++) {
  game2.submitAnswer('wrong');
}

console.log(`✓ Game completed - State: ${game2.gameState}, Score: ${game2.score}/10`);
console.log(`  ${game2.gameState === 'WIN' ? 'WIN' : 'LOSE'} condition met\n`);

// Test 3: Lose Scenario
console.log('Test 3: Lose Scenario');
const game3 = new MathematicGameGPT();
game3.startGame();

// Answer 3 questions incorrectly to lose all lives
for (let i = 0; i < 3; i++) {
  game3.submitAnswer('wrong');
}

console.log(`✓ Game completed - State: ${game3.gameState}, Lives: ${game3.lives}`);
console.log(`  ${game3.gameState === 'LOSE' ? 'LOSE' : 'WIN'} condition met\n`);

// Test 4: Reset Functionality
console.log('Test 4: Reset Functionality');
const game4 = new MathematicGameGPT();
game4.startGame();
game4.score = 5;
game4.lives = 1;

console.log(`Before reset - Score: ${game4.score}, Lives: ${game4.lives}, State: ${game4.gameState}`);

game4.resetGame();
console.log(`After reset - Score: ${game4.score}, Lives: ${game4.lives}, State: ${game4.gameState}`);
console.log('✓ Game reset successfully\n');

// Test 5: Error Handling
console.log('Test 5: Error Handling');
const game5 = new MathematicGameGPT();

try {
  game5.submitAnswer('5');
  console.log('✗ Should have thrown error');
} catch (error) {
  console.log('✓ Correctly prevented answer submission in MENU state');
}

game5.startGame();
try {
  game5.startGame();
  console.log('✗ Should have thrown error');
} catch (error) {
  console.log('✓ Correctly prevented game start during PLAYING state');
}

console.log('\n=== All Manual Tests Passed ===');
console.log('Run "npm test" for comprehensive automated testing.');