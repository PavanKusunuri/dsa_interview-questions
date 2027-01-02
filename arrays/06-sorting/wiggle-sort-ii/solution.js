function wiggleSort(nums) {
  const ordered = [...nums].sort((a, b) => a - b);
  let small = (nums.length + 1) >> 1;
  let large = nums.length;
  for (let i = 0; i < nums.length; i++) nums[i] = ordered[i % 2 ? --large : --small];
}

module.exports = { wiggleSort };
