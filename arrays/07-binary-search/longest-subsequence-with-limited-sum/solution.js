// first index whose value is > x
const upperBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] <= x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function answerQueries(nums, queries) {
  const prefix = [...nums].sort((a, b) => a - b);
  for (let i = 1; i < prefix.length; i++) prefix[i] += prefix[i - 1];
  return queries.map((q) => upperBound(prefix, q));
}

module.exports = { answerQueries };
