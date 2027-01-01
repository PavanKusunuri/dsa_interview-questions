function numWaysFormTarget(words, target) {
  const mod = 1000000007;
  const ways = [1, ...new Array(target.length).fill(0)];
  for (let col = 0; col < words[0].length; col++) {
    const count = {};
    for (const w of words) count[w[col]] = (count[w[col]] ?? 0) + 1;
    for (let j = target.length; j > 0; j--) {
      ways[j] = (ways[j] + ways[j - 1] * (count[target[j - 1]] ?? 0)) % mod;
    }
  }
  return ways[target.length];
}

module.exports = { numWaysFormTarget };
