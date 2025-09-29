function generateSeries(a) {
  let series = [];
  for (let i = 1; i <= a; i++) {
    series.push(2 * i - 1);  // Formula for ith odd number
  }
  return series.join(", ");
}

console.log(generateSeries(2));