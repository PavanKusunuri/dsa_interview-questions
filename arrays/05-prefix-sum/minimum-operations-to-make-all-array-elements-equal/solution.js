// first index whose value is >= x
const lowerBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] < x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function minOperations(nums, queries) {
  const s = [...nums].sort((a, b) => a - b);
  const prefix = [0];
  for (const x of s) prefix.push(prefix[prefix.length - 1] + x);
  return queries.map((q) => {
    const i = lowerBound(s, q);
    return q * i - prefix[i] + prefix[s.length] - prefix[i] - q * (s.length - i);
  });
}

module.exports = { minOperations };
