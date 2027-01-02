function canChoose(groups, nums) {
  let start = 0;
  for (const group of groups) {
    while (start + group.length <= nums.length && !group.every((x, i) => nums[start + i] === x)) start++;
    if (start + group.length > nums.length) return false;
    start += group.length;
  }
  return true;
}

module.exports = { canChoose };
