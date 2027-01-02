function maximumPrimeDifference(nums) {
  const isPrime = (x) => {
    for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
    return x > 1;
  };
  const first = nums.findIndex(isPrime);
  let last = nums.length - 1;
  while (!isPrime(nums[last])) last--;
  return last - first;
}

module.exports = { maximumPrimeDifference };
