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
