const MathematicGameGPT = require('../src/game');

describe('MathematicGameGPT - Game Reset and Restart Functionality', () => {
  let game;
  
  beforeEach(() => {
    game = new MathematicGameGPT();
  });

  test('should reset game from any state', () => {
    // Simulate game in progress
    game.startGame();
    game.score = 5;
    game.lives = 1;
    game.questionsAnswered = 7;
    
    const resetResult = game.resetGame();
    
    expect(resetResult.success).toBe(true);
    expect(resetResult.gameState).toBe('MENU');
    expect(game.gameState).toBe('MENU');
    expect(game.score).toBe(0);
    expect(game.lives).toBe(3);
    expect(game.questionsAnswered).toBe(0);
    expect(game.currentQuestion).toBeNull();
  });

  test('should reset game from win state', () => {
    // Simulate winning game
    game.startGame();
    game.gameState = 'WIN';
    game.score = 8;
    game.questionsAnswered = 10;
    
    const resetResult = game.resetGame();
    
    expect(resetResult.success).toBe(true);
    expect(game.gameState).toBe('MENU');
    expect(game.score).toBe(0);
    expect(game.questionsAnswered).toBe(0);
  });

  test('should reset game from lose state', () => {
    // Simulate losing game
    game.startGame();
    game.gameState = 'LOSE';
    game.score = 4;
    game.lives = 0;
    game.questionsAnswered = 8;
    
    const resetResult = game.resetGame();
    
    expect(resetResult.success).toBe(true);
    expect(game.gameState).toBe('MENU');
    expect(game.score).toBe(0);
    expect(game.lives).toBe(3);
    expect(game.questionsAnswered).toBe(0);
  });

  test('should allow new game after reset', () => {
    // Play and lose a game
    game.startGame();
    game.gameState = 'LOSE';
    game.score = 2;
    game.lives = 0;
    
    // Reset
    game.resetGame();
    
    // Should be able to start new game
    const startResult = game.startGame();
    expect(startResult.success).toBe(true);
    expect(game.gameState).toBe('PLAYING');
    expect(game.score).toBe(0);
    expect(game.lives).toBe(3);
  });

  test('should maintain difficulty after reset', () => {
    game.setDifficulty('hard');
    expect(game.difficulty).toBe('hard');
    
    game.startGame();
    game.resetGame();
    
    expect(game.difficulty).toBe('hard');
  });

  test('should allow difficulty change after reset', () => {
    game.startGame();
    game.resetGame();
    
    const diffResult = game.setDifficulty('medium');
    expect(diffResult.success).toBe(true);
    expect(game.difficulty).toBe('medium');
  });

  test('should reset multiple times correctly', () => {
    // First game
    game.startGame();
    game.score = 5;
    game.gameState = 'WIN';
    
    // First reset
    game.resetGame();
    expect(game.gameState).toBe('MENU');
    expect(game.score).toBe(0);
    
    // Second game
    game.startGame();
    game.score = 3;
    game.lives = 1;
    game.gameState = 'PLAYING';
    
    // Second reset
    game.resetGame();
    expect(game.gameState).toBe('MENU');
    expect(game.score).toBe(0);
    expect(game.lives).toBe(3);
  });

  test('should return appropriate reset message', () => {
    const resetResult = game.resetGame();
    
    expect(resetResult.success).toBe(true);
    expect(resetResult.message).toContain('Game has been reset');
    expect(resetResult.message).toContain('Ready to start a new game');
  });
});

describe('MathematicGameGPT - Game Restart Scenarios', () => {
  let game;
  
  test('should handle quick restart after win', () => {
    game = new MathematicGameGPT();
    
    // Simulate winning by directly setting the state
    game.startGame();
    game.score = 8;
    game.questionsAnswered = 10;
    game.gameState = 'WIN';
    
    expect(game.gameState).toBe('WIN');
    
    // Reset and start new game
    game.resetGame();
    const newGameResult = game.startGame();
    
    expect(newGameResult.success).toBe(true);
    expect(game.gameState).toBe('PLAYING');
    expect(game.score).toBe(0);
    expect(game.lives).toBe(3);
    expect(game.questionsAnswered).toBe(0);
  });

  test('should handle quick restart after loss', () => {
    game = new MathematicGameGPT();
    
    // Simulate losing
    game.startGame();
    for (let i = 0; i < 3; i++) {
      game.currentQuestion = {
        question: `Question ${i + 1}`,
        answer: (i + 1).toString(),
        num1: i,
        num2: 1,
        operator: '+'
      };
      game.submitAnswer('wrong');
    }
    
    expect(game.gameState).toBe('LOSE');
    
    // Reset and start new game
    game.resetGame();
    const newGameResult = game.startGame();
    
    expect(newGameResult.success).toBe(true);
    expect(game.gameState).toBe('PLAYING');
    expect(game.score).toBe(0);
    expect(game.lives).toBe(3);
  });
});