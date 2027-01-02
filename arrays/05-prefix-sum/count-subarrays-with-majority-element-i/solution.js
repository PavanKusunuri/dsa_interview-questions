function countMajoritySubarrays(nums, target) {
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    let balance = 0;
    for (let j = i; j < nums.length; j++) {
      balance += nums[j] === target ? 1 : -1;
      if (balance > 0) total++;
    }
  }
  return total;
}

module.exports = { countMajoritySubarrays };
