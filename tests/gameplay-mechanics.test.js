const MathematicGameGPT = require('../src/game');

describe('MathematicGameGPT - Core Gameplay Mechanics', () => {
  let game;
  
  beforeEach(() => {
    game = new MathematicGameGPT();
  });

  test('should generate valid math questions for easy difficulty', () => {
    game.resetGame();
    game.setDifficulty('easy');
    const question = game.generateQuestion();
    
    expect(question).toHaveProperty('question');
    expect(question).toHaveProperty('answer');
    expect(question).toHaveProperty('num1');
    expect(question).toHaveProperty('num2');
    expect(question).toHaveProperty('operator');
    
    // Verify it's a valid math expression
    expect(question.num1).toBeGreaterThanOrEqual(1);
    expect(question.num1).toBeLessThanOrEqual(10);
    expect(question.num2).toBeGreaterThanOrEqual(1);
    expect(question.num2).toBeLessThanOrEqual(10);
    expect(['+', '-']).toContain(question.operator);
    
    // Verify the answer is correct
    let expectedAnswer;
    switch (question.operator) {
      case '+':
        expectedAnswer = question.num1 + question.num2;
        break;
      case '-':
        expectedAnswer = question.num1 - question.num2;
        break;
    }
    expect(question.answer).toBe(expectedAnswer.toString());
  });

  test('should generate valid math questions for medium difficulty', () => {
    game.resetGame();
    game.setDifficulty('medium');
    const question = game.generateQuestion();
    
    expect(question.num1).toBeGreaterThanOrEqual(1);
    expect(question.num1).toBeLessThanOrEqual(20);
    expect(question.num2).toBeGreaterThanOrEqual(1);
    expect(question.num2).toBeLessThanOrEqual(20);
    expect(['+', '-', '*']).toContain(question.operator);
  });

  test('should generate valid math questions for hard difficulty', () => {
    game.resetGame();
    game.setDifficulty('hard');
    const question = game.generateQuestion();
    
    expect(question.num1).toBeGreaterThanOrEqual(1);
    expect(question.num1).toBeLessThanOrEqual(50);
    expect(question.num2).toBeGreaterThanOrEqual(1);
    expect(question.num2).toBeLessThanOrEqual(50);
    expect(['+', '-', '*', '/']).toContain(question.operator);
    
    // For division, ensure clean division
    if (question.operator === '/') {
      expect(question.num1 % question.num2).toBe(0);
    }
  });

  test('should handle correct answers correctly', () => {
    // Start game and set up a known question
    game.startGame();
    const knownQuestion = {
      question: 'What is 2 + 3?',
      answer: '5',
      num1: 2,
      num2: 3,
      operator: '+'
    };
    game.currentQuestion = knownQuestion;
    
    const result = game.submitAnswer('5');
    
    expect(result.correct).toBe(true);
    expect(result.score).toBe(1);
    expect(result.lives).toBe(3);
    expect(result.questionsAnswered).toBe(1);
    expect(result.nextQuestion).toBeDefined();
    expect(game.score).toBe(1);
    expect(game.questionsAnswered).toBe(1);
  });

  test('should handle incorrect answers correctly', () => {
    // Start game and set up a known question
    game.startGame();
    const knownQuestion = {
      question: 'What is 2 + 3?',
      answer: '5',
      num1: 2,
      num2: 3,
      operator: '+'
    };
    game.currentQuestion = knownQuestion;
    
    const result = game.submitAnswer('6');
    
    expect(result.correct).toBe(false);
    expect(result.score).toBe(0);
    expect(result.lives).toBe(2);
    expect(result.questionsAnswered).toBe(1);
    expect(result.correctAnswer).toBeDefined();
    expect(result.nextQuestion).toBeDefined();
    expect(game.lives).toBe(2);
    expect(game.questionsAnswered).toBe(1);
  });

  test('should handle answer submission with whitespace', () => {
    game.startGame();
    game.currentQuestion = {
      question: 'What is 5 + 5?',
      answer: '10',
      num1: 5,
      num2: 5,
      operator: '+'
    };
    
    const result = game.submitAnswer(' 10 ');
    expect(result.correct).toBe(true);
    expect(game.score).toBe(1);
  });

  test('should handle numeric answers as strings', () => {
    game.startGame();
    game.currentQuestion = {
      question: 'What is 3 + 4?',
      answer: '7',
      num1: 3,
      num2: 4,
      operator: '+'
    };
    
    const result = game.submitAnswer(7);
    expect(result.correct).toBe(true);
    expect(game.score).toBe(1);
  });

  test('should throw error when submitting answer outside playing state', () => {
    expect(() => game.submitAnswer('5')).toThrow('Answers can only be submitted in PLAYING state');
  });

  test('should throw error when submitting answer with no current question', () => {
    game.startGame();
    game.currentQuestion = null;
    
    expect(() => game.submitAnswer('5')).toThrow('No current question to answer');
  });
});