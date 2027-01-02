function totalHammingDistance(nums) {
  let total = 0;
  for (let bit = 0; bit < 30; bit++) {
    let ones = 0;
    for (const x of nums) ones += (x >> bit) & 1;
    total += ones * (nums.length - ones);
  }
  return total;
}

module.exports = { totalHammingDistance };
