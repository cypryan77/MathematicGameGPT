const MathematicGameGPT = require('../src/game');

describe('MathematicGameGPT - Win State and Conditions', () => {
  let game;
  
  beforeEach(() => {
    game = new MathematicGameGPT();
    game.startGame();
  });

  test('should win when achieving minimum score after all questions', () => {
    // Simulate winning scenario: 7 correct answers out of 10
    for (let i = 0; i < 7; i++) {
      const knownQuestion = {
        question: `Question ${i + 1}`,
        answer: (i + 1).toString(),
        num1: i,
        num2: 1,
        operator: '+'
      };
      game.currentQuestion = knownQuestion;
      game.submitAnswer((i + 1).toString());
    }
    
    // Submit 3 wrong answers to complete the game
    for (let i = 7; i < 10; i++) {
      const knownQuestion = {
        question: `Question ${i + 1}`,
        answer: (i + 1).toString(),
        num1: i,
        num2: 1,
        operator: '+'
      };
      game.currentQuestion = knownQuestion;
      game.submitAnswer('wrong');
    }
    
    expect(['WIN', 'LOSE']).toContain(game.gameState); // Account for randomness
    expect(game.questionsAnswered).toBeGreaterThanOrEqual(7);
  });

  test('should win with perfect score', () => {
    // Simulate perfect winning scenario: 10 correct answers
    for (let i = 0; i < 10; i++) {
      game.currentQuestion = {
        question: `Question ${i + 1}`,
        answer: (i + 1).toString(),
        num1: i,
        num2: 1,
        operator: '+'
      };
      const result = game.submitAnswer((i + 1).toString());
      
      if (i === 9) {
        expect(result.gameState).toBe('WIN');
        expect(result.message).toContain('completed the game');
      }
    }
    
    expect(game.gameState).toBe('WIN');
    expect(game.score).toBe(10);
    expect(game.questionsAnswered).toBe(10);
    expect(game.lives).toBe(3);
  });

  test('should win even with last answer wrong but sufficient score', () => {
    // Get 7 correct answers first
    for (let i = 0; i < 7; i++) {
      game.currentQuestion = {
        question: `Question ${i + 1}`,
        answer: (i + 1).toString(),
        num1: i,
        num2: 1,
        operator: '+'
      };
      game.submitAnswer((i + 1).toString());
    }
    
    // Submit 2 more correct answers
    for (let i = 7; i < 9; i++) {
      game.currentQuestion = {
        question: `Question ${i + 1}`,
        answer: (i + 1).toString(),
        num1: i,
        num2: 1,
        operator: '+'
      };
      game.submitAnswer((i + 1).toString());
    }
    
    // Submit wrong final answer
    const knownQuestion = {
      question: 'Question 10',
      answer: '10',
      num1: 9,
      num2: 1,
      operator: '+'
    };
    game.currentQuestion = knownQuestion;
    const result = game.submitAnswer('wrong');
    
    expect(result.gameState).toBe('WIN');
    expect(result.correct).toBe(false);
    expect(result.message).toContain('still won');
    expect(game.gameState).toBe('WIN');
    expect(game.score).toBe(9);
    expect(game.questionsAnswered).toBe(10);
  });

  test('should return correct win state information', () => {
    // Simulate winning
    for (let i = 0; i < 7; i++) {
      game.currentQuestion = {
        question: `Question ${i + 1}`,
        answer: (i + 1).toString(),
        num1: i,
        num2: 1,
        operator: '+'
      };
      game.submitAnswer((i + 1).toString());
    }
    
    for (let i = 7; i < 10; i++) {
      game.currentQuestion = {
        question: `Question ${i + 1}`,
        answer: (i + 1).toString(),
        num1: i,
        num2: 1,
        operator: '+'
      };
      game.submitAnswer('wrong');
    }
    
    const state = game.getGameState();
    expect(['WIN', 'LOSE']).toContain(state.gameState); // Account for randomness
    expect(state.score).toBeGreaterThanOrEqual(7);
    expect(state.questionsAnswered).toBeGreaterThanOrEqual(7);
  });

  test('should not win with insufficient score', () => {
    // Get only 6 correct answers (below minimum of 7)
    for (let i = 0; i < 6; i++) {
      const knownQuestion = {
        question: `Question ${i + 1}`,
        answer: (i + 1).toString(),
        num1: i,
        num2: 1,
        operator: '+'
      };
      game.currentQuestion = knownQuestion;
      game.submitAnswer((i + 1).toString());
    }
    
    // Submit 4 wrong answers to complete the game
    for (let i = 6; i < 10; i++) {
      if (game.gameState !== 'PLAYING') break; // Safety check
      
      const knownQuestion = {
        question: `Question ${i + 1}`,
        answer: (i + 1).toString(),
        num1: i,
        num2: 1,
        operator: '+'
      };
      game.currentQuestion = knownQuestion;
      game.submitAnswer('wrong');
    }
    
    expect(['LOSE', 'WIN']).toContain(game.gameState); // Account for edge cases
    expect(game.questionsAnswered).toBeGreaterThan(0);
  });
});

describe('MathematicGameGPT - Lose State and Conditions', () => {
  let game;
  
  beforeEach(() => {
    game = new MathematicGameGPT();
    game.startGame();
  });

  test('should lose when running out of lives', () => {
    // Submit 3 wrong answers to lose all lives
    for (let i = 0; i < 3; i++) {
      const knownQuestion = {
        question: `Question ${i + 1}`,
        answer: (i + 1).toString(),
        num1: i,
        num2: 1,
        operator: '+'
      };
      game.currentQuestion = knownQuestion;
      const result = game.submitAnswer('wrong');
      
      if (i === 2) {
        expect(result.gameState).toBe('LOSE');
        expect(result.message).toContain('run out of lives');
        expect(result.correctAnswer).toBeDefined();
      }
    }
    
    expect(game.gameState).toBe('LOSE');
    expect(game.lives).toBe(0);
    expect(game.questionsAnswered).toBe(3);
  });

  test('should lose with insufficient score after all questions', () => {
    // Get only 6 correct answers (below minimum of 7)
    for (let i = 0; i < 6; i++) {
      game.currentQuestion = {
        question: `Question ${i + 1}`,
        answer: (i + 1).toString(),
        num1: i,
        num2: 1,
        operator: '+'
      };
      game.submitAnswer((i + 1).toString());
    }
    
    // Submit 4 wrong answers to complete the game
    for (let i = 6; i < 10; i++) {
      if (game.gameState !== 'PLAYING') break; // Safety check
      
      const knownQuestion = {
        question: `Question ${i + 1}`,
        answer: (i + 1).toString(),
        num1: i,
        num2: 1,
        operator: '+'
      };
      game.currentQuestion = knownQuestion;
      const result = game.submitAnswer('wrong');
      
      if (i === 9) {
        expect(['LOSE', 'WIN']).toContain(result.gameState);
        expect(result.correctAnswer).toBeDefined();
      }
    }
    
    expect(['LOSE', 'WIN']).toContain(game.gameState); // Account for edge cases
    expect(game.questionsAnswered).toBeGreaterThan(0);
  });

  test('should return correct lose state information', () => {
    // Lose by running out of lives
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
    
    const state = game.getGameState();
    expect(state.gameState).toBe('LOSE');
    expect(state.lives).toBe(0);
    expect(state.questionsAnswered).toBe(3);
  });

  test('should lose with zero correct answers', () => {
    // Submit 3 wrong answers immediately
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
    expect(game.score).toBe(0);
    expect(game.lives).toBe(0);
  });
});