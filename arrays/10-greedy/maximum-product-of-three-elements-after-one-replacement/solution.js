function maxProduct(nums) {
  let a = 0;
  let b = 0;
  for (const x of nums) {
    const v = Math.abs(x);
    if (v > a) [a, b] = [v, a];
    else if (v > b) b = v;
  }
  return a * b * 100000;
}

module.exports = { maxProduct };
