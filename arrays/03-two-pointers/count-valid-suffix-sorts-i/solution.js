function countSuffix(nums, target) {
  const sorted = (a) => String([...a].sort((x, y) => x - y));
  if (sorted(nums) !== sorted(target)) return 0;
  const n = nums.length;
  let same = 0;
  while (same < n && nums[same] === target[same]) same++;
  let start = n - 1;
  while (start && target[start - 1] >= target[start]) start--;
  return Math.max(0, Math.min(same, n - 1) - start + 1);
}

module.exports = { countSuffix };
