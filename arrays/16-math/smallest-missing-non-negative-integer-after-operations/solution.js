function findSmallestInteger(nums, value) {
  const left = new Array(value).fill(0);
  for (const x of nums) left[((x % value) + value) % value]++;
  let mex = 0;
  while (left[mex % value]) left[mex++ % value]--;
  return mex;
}

module.exports = { findSmallestInteger };
