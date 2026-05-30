let score=JSON.parse(localStorage.getItem('score'))||
      {
         wins:0,
         losses:0,
         ties:0
      };

      

      // if(score===null){
      //    score={
      //       wins:0,
      //       losses:0,
      //       ties:0
      //    };
      // }
     
      updateScore();

      function playGame(playerMove){
          const computerMove = pickComputerMove();
               let result='';

                   if(playerMove === 'Scissors'){ 
                     if(computerMove === 'Rock'){
                        result = 'You lose.';
                     }
                     else if (computerMove === 'Paper'){
                        result='You win.';
                     }
                     else if (computerMove === 'Scissors'){
                        result='Tie.';
                     }
                     }

               else if (playerMove === 'Paper'){
                   if(computerMove === 'Rock'){
                        result = 'You win.';
                     }
                     else if (computerMove === 'Paper'){
                        result='Tie.';
                     }
                     else if (computerMove === 'Scissors'){
                        result='You lose.';
                     }
               }
               else if (playerMove === 'Rock'){
                    if(computerMove === 'Rock'){
                        result = 'Tie.';
                     }
                     else if (computerMove === 'Paper'){
                        result='You lose.';
                     }
                     else if (computerMove === 'Scissors'){
                        result='You win.';
                     }
               }


               if(result==='You win.'){
                  score.wins+=1;
               }
               else if (result === 'You lose.'){
                  score.losses+=1;
               }
               else if (result === 'Tie.'){
                  score.ties+=1;
               }

               localStorage.setItem('score',JSON.stringify(score));

            const moveElement = document.querySelector('.js-move');
            moveElement.innerHTML = `You
            <img src="./image/${playerMove}-emoji.png" class="img-move">
            <img src="./image/${computerMove}-emoji.png" class="img-move">
            computer`;
            console.log(moveElement);


            const resultElement = document.querySelector('.js-result');
            resultElement.innerHTML= `${result}`;


               updateScore();


           }


   function pickComputerMove(){
      const randomnumber=Math.random();
         
         let computerMove='';

         if(randomnumber>=0 && randomnumber <1/3){
            computerMove ='Rock';
         }else if(randomnumber>=1/3 && randomnumber < 2/3){
            computerMove='Paper';
         }else if (randomnumber >2/3 && randomnumber <1){
            computerMove='Scissors';
         }
            return computerMove;

            }

            function updateScore(){
                const scoreElement= document.querySelector('.js-score');
                scoreElement.innerHTML=`wins: ${score.wins}, losses: ${score.losses}, tie: ${score.ties}`;
            }
