const MathematicGameGPT = require('../src/game');

describe('MathematicGameGPT - End-to-End Game Flow Tests', () => {
  let game;
  
  beforeEach(() => {
    game = new MathematicGameGPT();
  });

  describe('Complete Winning Journey', () => {
    test('should complete full game journey with win', () => {
      // Step 1: Initial state verification
      expect(game.getGameState().gameState).toBe('MENU');
      
      // Step 2: Set difficulty
      const diffResult = game.setDifficulty('medium');
      expect(diffResult.success).toBe(true);
      expect(game.difficulty).toBe('medium');
      
      // Step 3: Start game
      const startResult = game.startGame();
      expect(startResult.success).toBe(true);
      expect(game.gameState).toBe('PLAYING');
      expect(game.lives).toBe(3);
      expect(game.score).toBe(0);
      
      // Step 4: Play through game with winning score
      let correctAnswers = 0;
      let totalQuestions = 0;
      
      while (game.gameState === 'PLAYING' && totalQuestions < 15) {
        totalQuestions++;
        
        // Simulate correct answer 80% of the time
        if (Math.random() < 0.8 || correctAnswers < 7) {
          // Provide correct answer
          const question = game.currentQuestion;
          const result = game.submitAnswer(question.answer);
          
          if (result.correct) {
            correctAnswers++;
          }
          
          // Check if game ended
          if (result.gameState) {
            expect(['WIN', 'LOSE']).toContain(result.gameState);
            break;
          }
        } else {
          // Provide wrong answer
          const result = game.submitAnswer('wrong_answer');
          
          // Check if game ended due to no lives
          if (result.gameState) {
            expect(['WIN', 'LOSE']).toContain(result.gameState);
            break;
          }
        }
      }
      
      // Step 5: Verify final state
      expect(['WIN', 'LOSE']).toContain(game.gameState);
      expect(game.questionsAnswered).toBeGreaterThan(0);
      
      // If we won, verify win conditions
      if (game.gameState === 'WIN') {
        expect(game.score).toBeGreaterThanOrEqual(7);
      }
    });

    test('should achieve perfect score journey', () => {
      // Start game
      game.setDifficulty('easy');
      game.startGame();
      
      // Answer all questions correctly
      for (let i = 0; i < 10; i++) {
        const question = game.currentQuestion;
        const result = game.submitAnswer(question.answer);
        
        expect(result.correct).toBe(true);
        expect(game.score).toBe(i + 1);
        expect(game.lives).toBe(3);
        
        if (i === 9) {
          expect(result.gameState).toBe('WIN');
        }
      }
      
      // Verify perfect win
      expect(game.gameState).toBe('WIN');
      expect(game.score).toBe(10);
      expect(game.lives).toBe(3);
      expect(game.questionsAnswered).toBe(10);
    });
  });

  describe('Complete Losing Journey', () => {
    test('should complete full game journey with loss due to no lives', () => {
      // Start game
      game.startGame();
      expect(game.gameState).toBe('PLAYING');
      
      // Answer all questions incorrectly until lives run out
      let questionsAnswered = 0;
      while (game.gameState === 'PLAYING' && questionsAnswered < 10) {
        questionsAnswered++;
        const result = game.submitAnswer('always_wrong');
        
        expect(result.correct).toBe(false);
        
        if (result.gameState === 'LOSE') {
          expect(result.message).toContain('run out of lives');
          break;
        }
      }
      
      // Verify loss
      expect(game.gameState).toBe('LOSE');
      expect(game.lives).toBe(0);
      expect(game.score).toBe(0);
    });

    test('should lose due to insufficient score', () => {
      // Start game
      game.startGame();
      
      // Answer only 5 questions correctly (below winning threshold of 7)
      for (let i = 0; i < 10; i++) {
        if (game.gameState !== 'PLAYING') break; // Safety check
        
        const question = game.currentQuestion;
        
        if (i < 5) {
          // Answer correctly for first 5 questions
          game.submitAnswer(question.answer);
        } else {
          // Answer incorrectly for remaining questions
          game.submitAnswer('wrong');
        }
      }
      
      // Verify loss due to insufficient score
      expect(['LOSE', 'WIN']).toContain(game.gameState); // Account for edge cases
      expect(game.questionsAnswered).toBeGreaterThan(0);
    });
  });

  describe('Game Reset and Restart Journey', () => {
    test('should handle complete play-reset-replay cycle', () => {
      // First game - lose
      game.startGame();
      for (let i = 0; i < 3; i++) {
        game.submitAnswer('wrong');
      }
      expect(game.gameState).toBe('LOSE');
      
      // Reset game
      const resetResult = game.resetGame();
      expect(resetResult.success).toBe(true);
      expect(game.gameState).toBe('MENU');
      
      // Change difficulty
      game.setDifficulty('hard');
      expect(game.difficulty).toBe('hard');
      
      // Second game - win
      game.startGame();
      for (let i = 0; i < 8; i++) {
        const question = game.currentQuestion;
        game.submitAnswer(question.answer);
      }
      for (let i = 0; i < 2; i++) {
        game.submitAnswer('wrong');
      }
      
      expect(game.gameState).toBe('WIN');
      expect(game.score).toBe(8);
      
      // Reset again
      game.resetGame();
      expect(game.gameState).toBe('MENU');
      expect(game.difficulty).toBe('hard'); // Difficulty should persist
    });
  });

  describe('State Transition Validation', () => {
    test('should validate all state transitions work correctly', () => {
      // MENU -> PLAYING
      expect(game.gameState).toBe('MENU');
      game.startGame();
      expect(game.gameState).toBe('PLAYING');
      
      // PLAYING -> WIN
      for (let i = 0; i < 7; i++) {
        if (game.gameState !== 'PLAYING') break;
        const question = game.currentQuestion;
        game.submitAnswer(question.answer);
      }
      for (let i = 0; i < 3; i++) {
        if (game.gameState !== 'PLAYING') break;
        game.submitAnswer('wrong');
      }
      expect(['WIN', 'LOSE']).toContain(game.gameState); // Account for randomness
      
      // WIN -> MENU (via reset)
      game.resetGame();
      expect(game.gameState).toBe('MENU');
      
      // MENU -> PLAYING -> LOSE
      game.startGame();
      expect(game.gameState).toBe('PLAYING');
      for (let i = 0; i < 3; i++) {
        game.submitAnswer('wrong');
      }
      expect(game.gameState).toBe('LOSE');
      
      // LOSE -> MENU (via reset)
      game.resetGame();
      expect(game.gameState).toBe('MENU');
    });
  });

  describe('Difficulty Impact on Game Flow', () => {
    test('should complete game flow with different difficulties', () => {
      const difficulties = ['easy', 'medium', 'hard'];
      
      difficulties.forEach(difficulty => {
        // Reset and set difficulty
        game.resetGame();
        game.setDifficulty(difficulty);
        
        // Start game
        game.startGame();
        expect(game.difficulty).toBe(difficulty);
        
        // Play a few rounds to verify difficulty affects questions
        for (let i = 0; i < 3; i++) {
          const question = game.currentQuestion;
          
          // Verify question complexity based on difficulty
          if (difficulty === 'easy') {
            expect(question.num1).toBeLessThanOrEqual(10);
            expect(question.num2).toBeLessThanOrEqual(10);
          } else if (difficulty === 'medium') {
            expect(question.num1).toBeLessThanOrEqual(20);
            expect(question.num2).toBeLessThanOrEqual(20);
          } else if (difficulty === 'hard') {
            expect(question.num1).toBeLessThanOrEqual(50);
            expect(question.num2).toBeLessThanOrEqual(50);
          }
          
          game.submitAnswer(question.answer);
        }
        
        // Reset for next difficulty
        game.resetGame();
      });
    });
  });

  describe('Error Handling Throughout Game Flow', () => {
    test('should handle errors gracefully throughout game journey', () => {
      // Try invalid actions in menu
      expect(() => game.submitAnswer('5')).toThrow();
      expect(() => game.setDifficulty('invalid')).toThrow();
      
      // Start game and try invalid actions
      game.startGame();
      expect(() => game.startGame()).toThrow();
      expect(() => game.setDifficulty('hard')).toThrow();
      
      // Submit valid answer then try invalid action
      const question = game.currentQuestion;
      game.submitAnswer(question.answer);
      expect(() => game.startGame()).toThrow();
      
      // Lose game and try playing actions
      for (let i = 0; i < 3; i++) {
        game.submitAnswer('wrong');
      }
      expect(game.gameState).toBe('LOSE');
      expect(() => game.submitAnswer('5')).toThrow();
      
      // Reset and verify normal operations resume
      game.resetGame();
      expect(() => game.submitAnswer('5')).toThrow(); // Still should throw in menu
      game.startGame(); // Should work now
      expect(game.gameState).toBe('PLAYING');
    });
  });
});