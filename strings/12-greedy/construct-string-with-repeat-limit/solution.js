function repeatLimitedString(s, repeatLimit) {
  const tally = new Map();
  for (const c of s) tally.set(c, (tally.get(c) ?? 0) + 1);
  const letters = [...tally.keys()].sort().reverse();
  const count = letters.map((c) => tally.get(c));
  let result = '';
  let j = 1;
  for (let i = 0; i < letters.length; i++) {
    while (count[i]) {
      const use = Math.min(count[i], repeatLimit);
      result += letters[i].repeat(use);
      count[i] -= use;
      if (!count[i]) break;
      j = Math.max(j, i + 1);
      while (j < letters.length && !count[j]) j++;
      if (j === letters.length) return result;
      result += letters[j];
      count[j]--;
    }
  }
  return result;
}

module.exports = { repeatLimitedString };
