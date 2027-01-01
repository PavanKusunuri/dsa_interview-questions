function longestAwesome(s) {
  const first = new Array(1024).fill(s.length);
  first[0] = -1;
  let mask = 0;
  let best = 0;
  for (let i = 0; i < s.length; i++) {
    mask ^= 1 << Number(s[i]);
    let earliest = first[mask];
    for (let b = 0; b < 10; b++) earliest = Math.min(earliest, first[mask ^ (1 << b)]);
    best = Math.max(best, i - earliest);
    first[mask] = Math.min(first[mask], i);
  }
  return best;
}

module.exports = { longestAwesome };
