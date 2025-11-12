const MathematicGameGPT = require('../src/game');

describe('MathematicGameGPT - Game Initialization and Startup', () => {
  let game;
  
  beforeEach(() => {
    game = new MathematicGameGPT();
  });

  test('should initialize with correct default values', () => {
    expect(game.score).toBe(0);
    expect(game.lives).toBe(3);
    expect(game.gameState).toBe('MENU');
    expect(game.difficulty).toBe('easy');
    expect(game.questionsAnswered).toBe(0);
    expect(game.questionsPerGame).toBe(10);
    expect(game.minScoreToWin).toBe(7);
    expect(game.currentQuestion).toBeNull();
  });

  test('should reset game to initial state', () => {
    // Simulate game progress
    game.score = 5;
    game.lives = 1;
    game.gameState = 'PLAYING';
    game.questionsAnswered = 7;
    
    const resetResult = game.resetGame();
    
    expect(resetResult.success).toBe(true);
    expect(game.score).toBe(0);
    expect(game.lives).toBe(3);
    expect(game.gameState).toBe('MENU');
    expect(game.questionsAnswered).toBe(0);
    expect(game.currentQuestion).toBeNull();
    expect(resetResult.gameState).toBe('MENU');
  });

  test('should return correct game state information', () => {
    const state = game.getGameState();
    
    expect(state).toHaveProperty('gameState', 'MENU');
    expect(state).toHaveProperty('score', 0);
    expect(state).toHaveProperty('lives', 3);
    expect(state).toHaveProperty('questionsAnswered', 0);
    expect(state).toHaveProperty('currentQuestion', null);
    expect(state).toHaveProperty('difficulty', 'easy');
  });

  test('should return correct game statistics', () => {
    const stats = game.getGameStats();
    
    expect(stats).toHaveProperty('questionsPerGame', 10);
    expect(stats).toHaveProperty('minScoreToWin', 7);
    expect(stats).toHaveProperty('currentDifficulty', 'easy');
    expect(stats).toHaveProperty('maxLives', 3);
  });
});

describe('MathematicGameGPT - Main Menu/Initial State', () => {
  let game;
  
  beforeEach(() => {
    game = new MathematicGameGPT();
  });

  test('should start game from menu state', () => {
    const startResult = game.startGame();
    
    expect(startResult.success).toBe(true);
    expect(game.gameState).toBe('PLAYING');
    expect(startResult.message).toContain('Game started');
    expect(startResult.currentQuestion).toBeDefined();
    expect(startResult.lives).toBe(3);
    expect(startResult.score).toBe(0);
  });

  test('should throw error when starting game from non-menu state', () => {
    game.gameState = 'PLAYING';
    
    expect(() => game.startGame()).toThrow('Game can only be started from MENU state');
  });

  test('should set difficulty in menu state', () => {
    const result = game.setDifficulty('medium');
    
    expect(result.success).toBe(true);
    expect(game.difficulty).toBe('medium');
    expect(result.message).toContain('Difficulty set to medium');
  });

  test('should throw error when setting invalid difficulty', () => {
    expect(() => game.setDifficulty('invalid')).toThrow('Invalid difficulty level');
  });

  test('should throw error when setting difficulty outside menu state', () => {
    game.gameState = 'PLAYING';
    
    expect(() => game.setDifficulty('hard')).toThrow('Difficulty can only be set in MENU state');
  });

  test('should detect game over state correctly', () => {
    expect(game.isGameOver()).toBe(false);
    
    game.gameState = 'WIN';
    expect(game.isGameOver()).toBe(true);
    
    game.gameState = 'LOSE';
    expect(game.isGameOver()).toBe(true);
    
    game.gameState = 'PLAYING';
    expect(game.isGameOver()).toBe(false);
  });
});