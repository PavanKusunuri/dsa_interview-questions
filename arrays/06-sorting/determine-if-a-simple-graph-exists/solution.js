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
function simpleGraphExists(degrees) {
  const d = [...degrees].sort((a, b) => b - a);
  const n = d.length;
  const prefix = [0];
  for (const x of d) prefix.push(prefix[prefix.length - 1] + x);
  if (prefix[n] % 2) return false;
  const ascending = [...d].reverse();
  for (let r = 1; r <= n; r++) {
    const split = n - lowerBound(ascending, r);
    const limit = r * (r - 1) + Math.max(split - r, 0) * r + prefix[n] - prefix[Math.max(split, r)];
    if (prefix[r] > limit) return false;
  }
  return true;
}

module.exports = { simpleGraphExists };
