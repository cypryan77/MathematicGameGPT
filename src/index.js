const MathematicGameGPT = require('./game');

function main() {
  const game = new MathematicGameGPT();
  
  console.log('Welcome to MathematicGameGPT!');
  console.log('Test your math skills and try to win!');
  
  while (true) {
    const state = game.getGameState();
    
    switch (state.gameState) {
      case 'MENU':
        console.log('\n=== MAIN MENU ===');
        console.log('1. Start Game');
        console.log('2. Set Difficulty');
        console.log('3. View Game Stats');
        console.log('4. Exit');
        
        const choice = require('readline-sync').question('Enter your choice (1-4): ');
        
        switch (choice) {
          case '1':
            try {
              const startResult = game.startGame();
              console.log(`\n${startResult.message}`);
              console.log(`Lives: ${startResult.lives} | Score: ${startResult.score}`);
              console.log(`Question: ${startResult.currentQuestion}`);
            } catch (error) {
              console.log(`Error: ${error.message}`);
            }
            break;
            
          case '2':
            const difficulty = require('readline-sync').question('Enter difficulty (easy/medium/hard): ');
            try {
              const diffResult = game.setDifficulty(difficulty.toLowerCase());
              console.log(diffResult.message);
            } catch (error) {
              console.log(`Error: ${error.message}`);
            }
            break;
            
          case '3':
            const stats = game.getGameStats();
            console.log('\n=== GAME STATISTICS ===');
            console.log(`Questions per game: ${stats.questionsPerGame}`);
            console.log(`Minimum score to win: ${stats.minScoreToWin}`);
            console.log(`Current difficulty: ${stats.currentDifficulty}`);
            console.log(`Maximum lives: ${stats.maxLives}`);
            break;
            
          case '4':
            console.log('Thanks for playing MathematicGameGPT!');
            process.exit(0);
            
          default:
            console.log('Invalid choice. Please try again.');
        }
        break;
        
      case 'PLAYING':
        const answer = require('readline-sync').question('Your answer: ');
        try {
          const result = game.submitAnswer(answer);
          console.log(`\n${result.message}`);
          
          if (result.gameState === 'WIN') {
            console.log('\n🎉 CONGRATULATIONS! YOU WON! 🎉');
            console.log(`Final Score: ${result.score}/${result.questionsAnswered}`);
            console.log(`Lives Remaining: ${result.lives}`);
          } else if (result.gameState === 'LOSE') {
            console.log('\n💔 GAME OVER 💔');
            console.log(`Final Score: ${result.score}/${result.questionsAnswered}`);
          } else {
            console.log(`Lives: ${result.lives} | Score: ${result.score} | Questions: ${result.questionsAnswered}`);
            if (result.nextQuestion) {
              console.log(`Next Question: ${result.nextQuestion}`);
            }
          }
        } catch (error) {
          console.log(`Error: ${error.message}`);
        }
        break;
        
      case 'WIN':
      case 'LOSE':
        console.log('\n=== GAME OVER ===');
        console.log('1. Play Again');
        console.log('2. Return to Menu');
        console.log('3. Exit');
        
        const gameOverChoice = require('readline-sync').question('Enter your choice (1-3): ');
        
        switch (gameOverChoice) {
          case '1':
            game.resetGame();
            const newGameResult = game.startGame();
            console.log(`\n${newGameResult.message}`);
            console.log(`Lives: ${newGameResult.lives} | Score: ${newGameResult.score}`);
            console.log(`Question: ${newGameResult.currentQuestion}`);
            break;
            
          case '2':
            game.resetGame();
            console.log('\nReturning to main menu...');
            break;
            
          case '3':
            console.log('Thanks for playing MathematicGameGPT!');
            process.exit(0);
            
          default:
            console.log('Invalid choice. Please try again.');
        }
        break;
    }
  }
}

// Only run the game if this file is executed directly
if (require.main === module) {
  main();
}

module.exports = { main };