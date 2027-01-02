const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function hasGroupsSizeX(deck) {
  const count = new Map();
  for (const x of deck) count.set(x, (count.get(x) ?? 0) + 1);
  return [...count.values()].reduce((a, b) => gcd(a, b)) > 1;
}

module.exports = { hasGroupsSizeX };
