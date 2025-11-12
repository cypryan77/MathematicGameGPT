const MathematicGameGPT = require('../src/game');

describe('MathematicGameGPT - Edge Cases and Error Handling', () => {
  let game;
  
  beforeEach(() => {
    game = new MathematicGameGPT();
  });

  test('should handle empty string answers', () => {
    game.startGame();
    game.currentQuestion = {
      question: 'What is 2 + 2?',
      answer: '4',
      num1: 2,
      num2: 2,
      operator: '+'
    };
    
    const result = game.submitAnswer('');
    expect(result.correct).toBe(false);
    expect(game.lives).toBe(2);
  });

  test('should handle null and undefined answers', () => {
    game.startGame();
    game.currentQuestion = {
      question: 'What is 1 + 1?',
      answer: '2',
      num1: 1,
      num2: 1,
      operator: '+'
    };
    
    // Test null
    const result1 = game.submitAnswer(null);
    expect(result1.correct).toBe(false);
    
    // Reset and test undefined
    game.lives = 3;
    const result2 = game.submitAnswer(undefined);
    expect(result2.correct).toBe(false);
  });

  test('should handle special characters in answers', () => {
    game.startGame();
    game.currentQuestion = {
      question: 'What is 5 + 5?',
      answer: '10',
      num1: 5,
      num2: 5,
      operator: '+'
    };
    
    const result = game.submitAnswer('10!@#');
    expect(result.correct).toBe(false);
    expect(game.lives).toBe(2);
  });

  test('should handle very large numbers in answers', () => {
    game.startGame();
    game.currentQuestion = {
      question: 'What is 1000000 + 1000000?',
      answer: '2000000',
      num1: 1000000,
      num2: 1000000,
      operator: '+'
    };
    
    const result = game.submitAnswer('2000000');
    expect(result.correct).toBe(true);
    expect(game.score).toBe(1);
  });

  test('should handle negative number answers', () => {
    game.startGame();
    game.currentQuestion = {
      question: 'What is 5 - 10?',
      answer: '-5',
      num1: 5,
      num2: 10,
      operator: '-'
    };
    
    const result = game.submitAnswer('-5');
    expect(result.correct).toBe(true);
    expect(game.score).toBe(1);
  });

  test('should handle decimal answers', () => {
    game.startGame();
    game.currentQuestion = {
      question: 'What is 10 / 4?',
      answer: '2.5',
      num1: 10,
      num2: 4,
      operator: '/'
    };
    
    const result = game.submitAnswer('2.5');
    expect(result.correct).toBe(true);
    expect(game.score).toBe(1);
  });

  test('should handle case sensitivity in difficulty setting', () => {
    // Test lowercase
    game.setDifficulty('medium');
    expect(game.difficulty).toBe('medium');
    
    // Test uppercase (should fail)
    game.resetGame();
    expect(() => game.setDifficulty('MEDIUM')).toThrow();
    
    // Test mixed case (should fail)
    expect(() => game.setDifficulty('Medium')).toThrow();
  });

  test('should handle invalid game state transitions', () => {
    // Try to submit answer from menu
    expect(() => game.submitAnswer('5')).toThrow('Answers can only be submitted in PLAYING state');
    
    // Try to start game from playing state
    game.startGame();
    expect(() => game.startGame()).toThrow('Game can only be started from MENU state');
    
    // Try to set difficulty from playing state
    expect(() => game.setDifficulty('hard')).toThrow('Difficulty can only be set in MENU state');
  });

  test('should handle division by zero prevention', () => {
    game.setDifficulty('hard');
    
    // Generate multiple questions to ensure none have division by zero
    for (let i = 0; i < 100; i++) {
      const question = game.generateQuestion();
      
      if (question.operator === '/') {
        expect(question.num2).not.toBe(0);
        expect(question.num1 % question.num2).toBe(0); // Ensure clean division
      }
    }
  });

  test('should handle extreme difficulty values', () => {
    // Test all valid difficulties
    const difficulties = ['easy', 'medium', 'hard'];
    
    difficulties.forEach(diff => {
      game.resetGame();
      game.setDifficulty(diff);
      
      const question = game.generateQuestion();
      expect(question).toBeDefined();
      expect(question.question).toBeDefined();
      expect(question.answer).toBeDefined();
    });
  });

  test('should handle rapid state changes', () => {
    game.startGame();
    
    // Rapid correct answers
    for (let i = 0; i < 5; i++) {
      game.currentQuestion = {
        question: `Question ${i + 1}`,
        answer: (i + 1).toString(),
        num1: i,
        num2: 1,
        operator: '+'
      };
      const result = game.submitAnswer((i + 1).toString());
      expect(result.correct).toBe(true);
      expect(game.score).toBe(i + 1);
    }
    
    // Rapid wrong answers
    for (let i = 0; i < 3; i++) {
      game.currentQuestion = {
        question: `Wrong Question ${i + 1}`,
        answer: (i + 10).toString(),
        num1: i + 10,
        num2: 0,
        operator: '+'
      };
      const result = game.submitAnswer('wrong');
      expect(result.correct).toBe(false);
    }
    
    expect(game.gameState).toBe('LOSE');
    expect(game.lives).toBe(0);
  });

  test('should handle boundary conditions in question generation', () => {
    game.setDifficulty('easy');
    
    // Test multiple generations to ensure boundaries are respected
    for (let i = 0; i < 1000; i++) {
      const question = game.generateQuestion();
      
      expect(question.num1).toBeGreaterThanOrEqual(1);
      expect(question.num1).toBeLessThanOrEqual(10);
      expect(question.num2).toBeGreaterThanOrEqual(1);
      expect(question.num2).toBeLessThanOrEqual(10);
    }
  });

  test('should handle concurrent game state queries', () => {
    game.startGame();
    
    // Multiple rapid state queries
    for (let i = 0; i < 10; i++) {
      const state = game.getGameState();
      expect(state.gameState).toBe('PLAYING');
      expect(state.score).toBeGreaterThanOrEqual(0);
      expect(state.lives).toBeGreaterThanOrEqual(0);
      expect(state.lives).toBeLessThanOrEqual(3);
    }
  });
});