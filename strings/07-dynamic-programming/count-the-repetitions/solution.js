function getMaxRepetitions(s1, n1, s2, n2) {
  if (![...s2].every((c) => s1.includes(c))) return 0;
  let seen = new Map();
  let index = 0;
  let count = 0;
  let block = 0;
  while (block < n1) {
    for (const c of s1) {
      if (c === s2[index] && ++index === s2.length) {
        index = 0;
        count++;
      }
    }
    block++;
    if (seen.has(index)) {
      const [previousBlock, previousCount] = seen.get(index);
      const cycles = Math.floor((n1 - block) / (block - previousBlock));
      count += cycles * (count - previousCount);
      block += cycles * (block - previousBlock);
      seen = new Map();
    } else seen.set(index, [block, count]);
  }
  return Math.floor(count / n2);
}

module.exports = { getMaxRepetitions };
