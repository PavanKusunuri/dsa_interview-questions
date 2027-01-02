function maxSumRangeQuery(nums, requests) {
  const uses = new Array(nums.length + 1).fill(0);
  for (const [start, end] of requests) {
    uses[start]++;
    uses[end + 1]--;
  }
  uses.pop();
  for (let i = 1; i < uses.length; i++) uses[i] += uses[i - 1];
  uses.sort((a, b) => a - b);
  const values = [...nums].sort((a, b) => a - b);
  let total = 0n;
  for (let i = 0; i < values.length; i++) total += BigInt(uses[i]) * BigInt(values[i]);
  return Number(total % 1000000007n);
}

module.exports = { maxSumRangeQuery };
