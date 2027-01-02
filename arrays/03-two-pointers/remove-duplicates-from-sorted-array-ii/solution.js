function removeDuplicates(nums) {
  let k = 0;
  for (const x of nums) {
    if (k < 2 || x !== nums[k - 2]) nums[k++] = x;
  }
  return k;
}

module.exports = { removeDuplicates };
