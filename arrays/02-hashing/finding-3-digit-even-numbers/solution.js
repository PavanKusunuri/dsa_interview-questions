function findEvenNumbers(digits) {
  const have = new Array(10).fill(0);
  for (const d of digits) have[d]++;
  const result = [];
  for (let x = 100; x < 1000; x += 2) {
    const need = new Array(10).fill(0);
    for (const d of String(x)) need[d]++;
    if (need.every((c, d) => c <= have[d])) result.push(x);
  }
  return result;
}

module.exports = { findEvenNumbers };
