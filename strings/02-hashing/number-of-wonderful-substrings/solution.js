function wonderfulSubstrings(word) {
  const count = new Array(1024).fill(0);
  count[0] = 1;
  let mask = 0;
  let total = 0;
  for (const c of word) {
    mask ^= 1 << (c.charCodeAt(0) - 97);
    total += count[mask];
    for (let b = 0; b < 10; b++) total += count[mask ^ (1 << b)];
    count[mask]++;
  }
  return total;
}

module.exports = { wonderfulSubstrings };
