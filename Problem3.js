function generateSeries(a) {
  let limit = a % 2 === 0 ? a - 1 : a; // adjust for even
  let series = [];
  
  for (let i = 1; i <= limit; i++) {
    series.push(2 * i - 1); // formula for odd numbers
  }

  return series.join(", ");
}


console.log(generateSeries(3)); // 1, 3, 5

