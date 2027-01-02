function divisibleTripletCount(nums, d) {
  const seen = new Map();
  let total = 0;
  for (let j = 0; j < nums.length; j++) {
    for (let k = j + 1; k < nums.length; k++) {
      total += seen.get((d - ((nums[j] + nums[k]) % d)) % d) ?? 0;
    }
    seen.set(nums[j] % d, (seen.get(nums[j] % d) ?? 0) + 1);
  }
  return total;
}

module.exports = { divisibleTripletCount };
