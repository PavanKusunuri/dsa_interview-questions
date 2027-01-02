function evenProduct(nums) {
  let total = 0;
  let last = 0;
  nums.forEach((x, i) => {
    if (x % 2 === 0) last = i + 1;
    total += last;
  });
  return total;
}

module.exports = { evenProduct };
