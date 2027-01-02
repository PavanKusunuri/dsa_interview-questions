function centeredSubarrays(nums) {
  let count = 0;
  for (let i = 0; i < nums.length; i++) {
    const seen = new Set();
    let total = 0;
    for (let j = i; j < nums.length; j++) {
      seen.add(nums[j]);
      total += nums[j];
      if (seen.has(total)) count++;
    }
  }
  return count;
}

module.exports = { centeredSubarrays };
