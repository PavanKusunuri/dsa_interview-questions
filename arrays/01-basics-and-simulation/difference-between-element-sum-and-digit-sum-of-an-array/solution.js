function differenceOfSum(nums) {
  let difference = 0;
  for (const x of nums) {
    difference += x;
    for (const d of String(x)) difference -= Number(d);
  }
  return Math.abs(difference);
}

module.exports = { differenceOfSum };
