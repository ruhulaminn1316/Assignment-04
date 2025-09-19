function totalFine( fare ) {
          // You have to write your code here
          if(fare <=0 || typeof(fare)!== "number"){
            return "Invalid"
          }
          else{
            let finePercentageAmount = fare*20/100;
            let additionalCharge = 30;
            let fine = fare + finePercentageAmount + additionalCharge;
            return fine;
          }
}



function  onlyCharacter( str ) {
          // You have to write your code here
          if(typeof(str) !== "string"){
            return "Invalid"
          }
          else{
            let stringResult ="";
            for(let stringSize = 0; stringSize<str.length;stringSize++){
                if(str[stringSize] !== " "){
                    stringResult = stringResult+str[stringSize].toUpperCase();
                }
            }
            return stringResult;
          }
}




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





function  isSame(arr1 , arr2 ) {
          // You have to write your code here
          if(!Array.isArray(arr1) || !Array.isArray(arr2)){
            return "Invalid"
          }
          else if(arr1.length !== arr2.length){
            return false;
          }
          else{
            for(let arryIndex = 0; arryIndex <arr1.length; arryIndex++){
                if (arr1[arryIndex] !== arr2[arryIndex]){
                    return false;
                }
            }
          }
          return true;
}



function  resultReport( marks ) {
          // You have to write your code here
          if(!Array.isArray(marks)){
            return "Invalid"
          }
          else if(marks.length === 0){
            return{ finalScore: 0, pass: 0, fail: 0 };
          }
          let studentTotalMarks = 0;
          let fail = 0;
          let pass = 0;
          for(let i=0; i<marks.length; i++){
            studentTotalMarks = studentTotalMarks+marks[i];
            if(marks[i] >= 40){
                pass++;
            }
             else{
                    fail++;
                }
          }

            let finalScore = Math.round(studentTotalMarks/marks.length);
            return {finalScore, pass,fail};


}
