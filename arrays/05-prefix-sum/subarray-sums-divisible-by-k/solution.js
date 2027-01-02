function subarraysDivByK(nums, k) {
  const seen = new Array(k).fill(0);
  seen[0] = 1;
  let total = 0;
  let count = 0;
  for (const x of nums) {
    total = (((total + x) % k) + k) % k;
    count += seen[total]++;
  }
  return count;
}

module.exports = { subarraysDivByK };
