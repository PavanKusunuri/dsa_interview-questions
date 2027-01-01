function longestPalindromeConcatSmall(s, t) {
  const parts = (w) => {
    const out = new Set(['']);
    for (let i = 0; i < w.length; i++) for (let j = i + 1; j <= w.length; j++) out.add(w.slice(i, j));
    return [...out];
  };
  const right = parts(t);
  let best = 0;
  for (const a of parts(s)) {
    for (const b of right) {
      const joined = a + b;
      if (joined.length > best && joined === [...joined].reverse().join('')) best = joined.length;
    }
  }
  return best;
}

module.exports = { longestPalindromeConcatSmall };
