const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function findKthSmallest(coins, k) {
  const terms = [[1, -1]];
  for (const c of coins) {
    const length = terms.length;
    for (let i = 0; i < length; i++) {
      const [value, sign] = terms[i];
      terms.push([(value / gcd(value, c)) * c, -sign]);
    }
  }
  terms.shift();
  let low = 1;
  let high = Math.min(...coins) * k;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    let count = 0;
    for (const [value, sign] of terms) count += sign * Math.floor(mid / value);
    if (count >= k) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { findKthSmallest };
