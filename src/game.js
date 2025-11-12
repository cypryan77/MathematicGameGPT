const readlineSync = require('readline-sync');

class MathematicGameGPT {
  constructor() {
    this.score = 0;
    this.lives = 3;
    this.currentQuestion = null;
    this.gameState = 'MENU'; // MENU, PLAYING, WIN, LOSE, GAME_OVER
    this.difficulty = 'easy';
    this.questionsAnswered = 0;
    this.questionsPerGame = 10;
    this.minScoreToWin = 7;
  }

  // Game initialization and startup
  initialize() {
    this.score = 0;
    this.lives = 3;
    this.questionsAnswered = 0;
    this.currentQuestion = null;
    this.gameState = 'MENU';
    this.difficulty = 'easy';
  }

  // Generate math question based on difficulty
  generateQuestion() {
    let num1, num2, operator, answer;
    
    switch (this.difficulty) {
      case 'easy':
        num1 = Math.floor(Math.random() * 10) + 1;
        num2 = Math.floor(Math.random() * 10) + 1;
        operator = ['+', '-'][Math.floor(Math.random() * 2)];
        break;
      case 'medium':
        num1 = Math.floor(Math.random() * 20) + 1;
        num2 = Math.floor(Math.random() * 20) + 1;
        operator = ['+', '-', '*'][Math.floor(Math.random() * 3)];
        break;
      case 'hard':
        num1 = Math.floor(Math.random() * 50) + 1;
        num2 = Math.floor(Math.random() * 50) + 1;
        operator = ['+', '-', '*', '/'][Math.floor(Math.random() * 4)];
        if (operator === '/' && num1 % num2 !== 0) {
          // Ensure clean division
          num2 = Math.floor(Math.random() * 10) + 1;
          num1 = num2 * (Math.floor(Math.random() * 5) + 1);
        }
        break;
    }

    switch (operator) {
      case '+':
        answer = num1 + num2;
        break;
      case '-':
        answer = num1 - num2;
        break;
      case '*':
        answer = num1 * num2;
        break;
      case '/':
        answer = Math.floor(num1 / num2);
        break;
    }

    return {
      question: `What is ${num1} ${operator} ${num2}?`,
      answer: answer.toString(),
      num1,
      num2,
      operator
    };
  }

  // Start the game
  startGame() {
    if (this.gameState !== 'MENU') {
      throw new Error('Game can only be started from MENU state');
    }
    
    this.gameState = 'PLAYING';
    this.score = 0;
    this.lives = 3;
    this.questionsAnswered = 0;
    this.currentQuestion = this.generateQuestion();
    
    return {
      success: true,
      message: 'Game started! Answer the math questions to win.',
      currentQuestion: this.currentQuestion.question,
      lives: this.lives,
      score: this.score
    };
  }

  // Submit an answer to the current question
  submitAnswer(userAnswer) {
    if (this.gameState !== 'PLAYING') {
      throw new Error('Answers can only be submitted in PLAYING state');
    }

    if (!this.currentQuestion) {
      throw new Error('No current question to answer');
    }

    const isCorrect = (userAnswer != null ? userAnswer.toString().trim() : '') === this.currentQuestion.answer;
    
    if (isCorrect) {
      this.score++;
      this.questionsAnswered++;
      
      // Check for win condition
      if (this.questionsAnswered >= this.questionsPerGame) {
        if (this.score >= this.minScoreToWin) {
          this.gameState = 'WIN';
          return {
            correct: true,
            message: 'Correct! You have completed the game!',
            gameState: 'WIN',
            score: this.score,
            lives: this.lives,
            questionsAnswered: this.questionsAnswered
          };
        } else {
          this.gameState = 'LOSE';
          return {
            correct: true,
            message: `Correct! But you didn't score enough to win. Final score: ${this.score}/${this.questionsPerGame}`,
            gameState: 'LOSE',
            score: this.score,
            lives: this.lives,
            questionsAnswered: this.questionsAnswered
          };
        }
      }
      
      // Generate next question
      this.currentQuestion = this.generateQuestion();
      return {
        correct: true,
        message: 'Correct! Here is your next question:',
        nextQuestion: this.currentQuestion.question,
        score: this.score,
        lives: this.lives,
        questionsAnswered: this.questionsAnswered
      };
    } else {
      this.lives--;
      this.questionsAnswered++;
      
      // Check for lose condition
      if (this.lives <= 0) {
        this.gameState = 'LOSE';
        return {
          correct: false,
          message: `Wrong answer! You have run out of lives. Game Over! Final score: ${this.score}/${this.questionsAnswered}`,
          gameState: 'LOSE',
          score: this.score,
          lives: this.lives,
          questionsAnswered: this.questionsAnswered,
          correctAnswer: this.currentQuestion.answer
        };
      }
      
      // Check if questions are exhausted
      if (this.questionsAnswered >= this.questionsPerGame) {
        if (this.score >= this.minScoreToWin) {
          this.gameState = 'WIN';
          return {
            correct: false,
            message: `Wrong answer! But you still won with score: ${this.score}/${this.questionsPerGame}`,
            gameState: 'WIN',
            score: this.score,
            lives: this.lives,
            questionsAnswered: this.questionsAnswered,
            correctAnswer: this.currentQuestion.answer
          };
        } else {
          this.gameState = 'LOSE';
          return {
            correct: false,
            message: `Wrong answer! Game Over! Final score: ${this.score}/${this.questionsPerGame}`,
            gameState: 'LOSE',
            score: this.score,
            lives: this.lives,
            questionsAnswered: this.questionsAnswered,
            correctAnswer: this.currentQuestion.answer
          };
        }
      }
      
      // Generate next question
      this.currentQuestion = this.generateQuestion();
      return {
        correct: false,
        message: `Wrong answer! You have ${this.lives} lives remaining. Here is your next question:`,
        nextQuestion: this.currentQuestion.question,
        score: this.score,
        lives: this.lives,
        questionsAnswered: this.questionsAnswered,
        correctAnswer: this.currentQuestion.answer
      };
    }
  }

  // Reset/restart the game
  resetGame() {
    const previousDifficulty = this.difficulty;
    this.initialize();
    this.difficulty = previousDifficulty; // Preserve difficulty setting
    return {
      success: true,
      message: 'Game has been reset. Ready to start a new game!',
      gameState: this.gameState
    };
  }

  // Get current game state
  getGameState() {
    return {
      gameState: this.gameState,
      score: this.score,
      lives: this.lives,
      questionsAnswered: this.questionsAnswered,
      currentQuestion: this.currentQuestion ? this.currentQuestion.question : null,
      difficulty: this.difficulty
    };
  }

  // Set difficulty
  setDifficulty(level) {
    const validLevels = ['easy', 'medium', 'hard'];
    if (!validLevels.includes(level)) {
      throw new Error('Invalid difficulty level. Must be: easy, medium, or hard');
    }
    
    if (this.gameState !== 'MENU') {
      throw new Error('Difficulty can only be set in MENU state');
    }
    
    this.difficulty = level;
    return {
      success: true,
      message: `Difficulty set to ${level}`,
      difficulty: this.difficulty
    };
  }

  // Check if game is over (win or lose)
  isGameOver() {
    return this.gameState === 'WIN' || this.gameState === 'LOSE';
  }

  // Get game statistics
  getGameStats() {
    return {
      questionsPerGame: this.questionsPerGame,
      minScoreToWin: this.minScoreToWin,
      currentDifficulty: this.difficulty,
      maxLives: 3
    };
  }
}

module.exports = MathematicGameGPT;