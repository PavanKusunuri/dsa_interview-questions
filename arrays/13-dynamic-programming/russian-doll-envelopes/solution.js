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
function maxEnvelopes(envelopes) {
  const tails = [];
  for (const [, h] of [...envelopes].sort((a, b) => a[0] - b[0] || b[1] - a[1])) tails[lowerBound(tails, h)] = h;
  return tails.length;
}

module.exports = { maxEnvelopes };
