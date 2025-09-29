function countMultiples(arr) {
  let result = {};

  // loop through 1 to 9
  for (let i = 1; i <= 9; i++) {
    result[i] = 0; // initialize count
    for (let num of arr) {
      if (num % i === 0) {
        result[i]++;
      }
    }
  }

  return result;
}

let input = [1, 2, 8, 9, 12, 46, 76, 82, 15, 20, 30];
console.log(countMultiples(input));
