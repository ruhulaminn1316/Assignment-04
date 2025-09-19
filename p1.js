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
