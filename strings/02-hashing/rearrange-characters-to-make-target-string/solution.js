function rearrangeCharacters(s, target) {
  const tally = (x) => {
    const count = new Map();
    for (const c of x) count.set(c, (count.get(c) ?? 0) + 1);
    return count;
  };
  const have = tally(s);
  return Math.min(...[...tally(target)].map(([c, need]) => Math.floor((have.get(c) ?? 0) / need)));
}

module.exports = { rearrangeCharacters };
