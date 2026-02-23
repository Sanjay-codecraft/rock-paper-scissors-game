let score =JSON.parse(localStorage.getItem('score')) || {
      wins: 0,
      losses: 0,
      ties: 0
    };

    updateScoreElement();

    // if(!score === null) {
    //   score = {
    //     wins: 0,
    //     losses: 0,
    //     ties: 0
    //   };
    // }

    function playGame(playerMove) {
      
      const compMove = pickComputerMove();

      let result= '';
      
      if(playerMove === 'scissors') {
        
        if(compMove === 'rock') {
          result = 'You Lose!';
        } else if(compMove === 'paper') {
          result = 'You Win!';
        } else if(compMove === 'scissors'){
          result = 'Tie!' 
        }
        
      } else if(playerMove === 'rock') {
        
        if(compMove === 'rock') {
          result = 'Tie!';
        } else if(compMove === 'paper') {
          result = 'You Lose!';
        } else if(compMove === 'scissors'){
          result = 'You Win!';
        }

      } else if(playerMove === 'paper'){

        if(compMove === 'rock') {
          result = 'You Win!';
        } else if(compMove === 'paper') {
          result = 'Tie!';
        } else if(compMove === 'scissors'){
          result = 'You Lose!';
        }
      }

      if(result === 'You Win!') {
        score.wins += 1;
      } else if(result === 'You Lose!') {
        score.losses += 1;
      } else if(result === 'Tie!'){
        score.ties += 1;
      }

      localStorage.setItem('score', JSON.stringify(score));

      updateScoreElement();
      
      document.querySelector('.js-result').innerHTML = result;
      
      document.querySelector('.js-moves').innerHTML = ` You
      <img class="move-icon" src="${playerMove}-emoji.png">
      <img class="move-icon" src="${compMove}-emoji.png">
      Computer`;

}  

    
    function updateScoreElement() {
      document.querySelector('.js-score')
        .innerHTML = `Wins : ${score.wins} , Losses : ${score.losses} , Ties : ${score.ties}`;
    }

    function pickComputerMove() {

      const randomNumber = Math.random();
      
      if(randomNumber >= 0 && randomNumber <= 1/3) {
      compMove = 'rock';
      } else if(randomNumber >= 1/3 && randomNumber <= 2/3){
        compMove = 'paper';
      } else if(randomNumber >= 2 / 3 && randomNumber < 1) {
        compMove = 'scissors';
      }
      return compMove;
    
  }