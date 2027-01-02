function circularGameLosers(n, k) {
  const held = new Set();
  for (let at = 0, turn = 1; !held.has(at); turn++) {
    held.add(at);
    at = (at + turn * k) % n;
  }
  const losers = [];
  for (let i = 0; i < n; i++) if (!held.has(i)) losers.push(i + 1);
  return losers;
}

module.exports = { circularGameLosers };
