function  bestTeam( player1, player2 ) {
          // You have to write your code here
          if(typeof(player1) !== "object" || player1 === null || typeof(player2) !== "object" || player2 === null){
            return "Invalid";
          }
          let scorePlayer1 = player1.foul + player1.cardY + player1.cardR;
          let scorePlayer2 = player2.foul + player2.cardY + player2.cardR;
          if(scorePlayer1 < scorePlayer2){
            return player1.name;
          }
          else if(scorePlayer2  < scorePlayer1){
                return player2.name;
            }
            else{

              return "Tie";
            }
          
        
}
