function sumOfFlooredPairs(nums) {
  const top = nums.reduce((a, b) => Math.max(a, b), 0);
  const count = new Array(top + 1).fill(0);
  for (const x of nums) count[x]++;
  const prefix = [0];
  for (let v = 1; v <= top; v++) prefix.push(prefix[v - 1] + count[v]);
  let total = 0;
  for (let v = 1; v <= top; v++) {
    if (!count[v]) continue;
    for (let start = v, k = 1; start <= top; start += v, k++) {
      const end = Math.min(start + v - 1, top);
      total = (total + count[v] * k * (prefix[end] - prefix[start - 1])) % 1000000007;
    }
  }
  return total;
}

module.exports = { sumOfFlooredPairs };
