function shortestSubarray(nums, k) {
  const prefix = [0];
  for (const x of nums) prefix.push(prefix[prefix.length - 1] + x);
  const starts = [];
  let head = 0;
  let best = Infinity;
  prefix.forEach((p, i) => {
    while (head < starts.length && p - prefix[starts[head]] >= k) best = Math.min(best, i - starts[head++]);
    while (head < starts.length && prefix[starts[starts.length - 1]] >= p) starts.pop();
    starts.push(i);
  });
  return best === Infinity ? -1 : best;
}

module.exports = { shortestSubarray };
