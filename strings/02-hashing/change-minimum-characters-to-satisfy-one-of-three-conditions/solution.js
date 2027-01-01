function minCharacters(a, b) {
  const tally = (s) => {
    const count = new Array(26).fill(0);
    for (const c of s) count[c.charCodeAt(0) - 97]++;
    return count;
  };
  const ca = tally(a);
  const cb = tally(b);
  let best = a.length + b.length - Math.max(...ca.map((v, i) => v + cb[i]));
  let lowA = 0;
  let lowB = 0;
  for (let i = 0; i < 25; i++) {
    lowA += ca[i];
    lowB += cb[i];
    best = Math.min(best, a.length - lowA + lowB, b.length - lowB + lowA);
  }
  return best;
}

module.exports = { minCharacters };
