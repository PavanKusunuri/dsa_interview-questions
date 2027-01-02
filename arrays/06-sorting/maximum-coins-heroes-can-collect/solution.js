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
function maximumCoins(heroes, monsters, coins) {
  const pairs = monsters.map((p, i) => [p, coins[i]]).sort((a, b) => a[0] - b[0]);
  const powers = pairs.map((p) => p[0]);
  const total = [0];
  for (const [, c] of pairs) total.push(total[total.length - 1] + c);
  return heroes.map((h) => total[upperBound(powers, h)]);
}

module.exports = { maximumCoins };
