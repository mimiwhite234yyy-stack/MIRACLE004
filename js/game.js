    let dice = document.querySelector("h1");
    let diceTwo = document.querySelector("h2");
    let btn = document.querySelector(".btn");
    // let btnTwo = document.querySelector(".btn2");
    let image = document.querySelector("img");
    let imageTwo = document.querySelector(".imagess");
    let playerOneScore;
    let playerTwoScore;
    
    

   
    btn.addEventListener("click", function() {
        
        let playerOneScore = Math.floor(Math.random()*6) + 1;
        dice.textContent = playerOneScore

        document.querySelector("img").src = "./image/dice" + playerOneScore + ".png";

         let playerTwoScore = Math.floor(Math.random()*6) + 1;
        dice.textContent = playerTwoScore

        document.querySelector(".imagess").src = "./image/dice" + playerTwoScore + ".png";

        if (playerOneScore === playerTwoScore) {
            dice.textContent ="DRAW";
        } else if (playerOneScore > playerTwoScore) {
            dice.textContent = "PLAYER 1 WINS";
        } else if (playerOneScore < playerTwoScore) {
            dice.textContent = "PLAYER 2 WINS";
        }
        
    })

    
       
    