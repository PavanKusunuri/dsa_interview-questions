function scoreDifference(nums) {
  let sign = 1;
  let total = 0;
  nums.forEach((x, i) => {
    if (x % 2) sign = -sign;
    if (i % 6 === 5) sign = -sign;
    total += sign * x;
  });
  return total;
}

module.exports = { scoreDifference };
