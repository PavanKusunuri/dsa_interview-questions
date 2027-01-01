function getHint(secret, guess) {
  let bulls = 0;
  const s = new Array(10).fill(0);
  const g = new Array(10).fill(0);
  for (let i = 0; i < secret.length; i++) {
    if (secret[i] === guess[i]) bulls++;
    else {
      s[secret[i]]++;
      g[guess[i]]++;
    }
  }
  const cows = s.reduce((sum, n, d) => sum + Math.min(n, g[d]), 0);
  return `${bulls}A${cows}B`;
}

module.exports = { getHint };
