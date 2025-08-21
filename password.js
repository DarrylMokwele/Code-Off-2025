const password = [20,19,5,"-",7,9,14,5,"-",4,9,15,12,"-",11,1,8,19,"-",26,14,2,23,26,25];

function decodePassword(arr) {
  let result = "";
  let letterIndex = 0; // count only letters (skip dashes)

  arr.forEach(item => {
    if (item === "-") {
      result += "-";
    } else if (typeof item === "number") {
      let letter;

      if (letterIndex % 2 === 0) {
        letter = numberToLetter(item);
      } else {
        let atbash = 27 - item;
        letter = numberToLetter(atbash);
      }

      result += letter;
      letterIndex++;
    }
  });

  return result;
}

function numberToLetter(num) {
  return String.fromCharCode(65 + num ); 
}

console.log("Decoded Message:", decodePassword(password));
