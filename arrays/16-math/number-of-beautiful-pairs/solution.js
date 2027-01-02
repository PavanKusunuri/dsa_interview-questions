const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function countBeautifulPairs(nums) {
  const first = new Array(10).fill(0);
  let total = 0;
  for (const x of nums) {
    for (let d = 1; d < 10; d++) if (gcd(d, x % 10) === 1) total += first[d];
    first[Number(String(x)[0])]++;
  }
  return total;
}

module.exports = { countBeautifulPairs };
