function numSubarrayBoundedMax(nums, left, right) {
  let total = 0;
  let tooBig = -1;
  let inside = -1;
  nums.forEach((x, i) => {
    if (x > right) tooBig = i;
    if (x >= left) inside = i;
    total += inside - tooBig;
  });
  return total;
}

module.exports = { numSubarrayBoundedMax };
