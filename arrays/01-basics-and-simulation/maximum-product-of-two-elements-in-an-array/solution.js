function maxProduct(nums) {
  let a = 0;
  let b = 0;
  for (const x of nums) {
    if (x > a) [a, b] = [x, a];
    else if (x > b) b = x;
  }
  return (a - 1) * (b - 1);
}

module.exports = { maxProduct };
