function countValidSubarrays(nums, x) {
  const digit = String(x);
  let count = 0;
  for (let i = 0; i < nums.length; i++) {
    let total = 0;
    for (let j = i; j < nums.length; j++) {
      total += nums[j];
      if (total % 10 === x && String(total)[0] === digit) count++;
    }
  }
  return count;
}

module.exports = { countValidSubarrays };
