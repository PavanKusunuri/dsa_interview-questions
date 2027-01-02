function splitArray(nums) {
  const n = nums.length;
  const composite = new Array(n).fill(false);
  let difference = 0;
  for (let i = 0; i < n; i++) {
    if (i > 1 && !composite[i]) for (let m = i * i; m < n; m += i) composite[m] = true;
    difference += i > 1 && !composite[i] ? nums[i] : -nums[i];
  }
  return Math.abs(difference);
}

module.exports = { splitArray };
