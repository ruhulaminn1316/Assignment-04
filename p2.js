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
