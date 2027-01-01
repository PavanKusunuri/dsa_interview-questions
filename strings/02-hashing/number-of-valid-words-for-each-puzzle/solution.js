function findNumOfValidWords(words, puzzles) {
  const mask = (text) => [...text].reduce((bits, c) => bits | (1 << (c.charCodeAt(0) - 97)), 0);
  const count = new Map();
  for (const w of words) count.set(mask(w), (count.get(mask(w)) ?? 0) + 1);
  return puzzles.map((puzzle) => {
    const first = mask(puzzle[0]);
    const rest = mask(puzzle.slice(1));
    let total = 0;
    for (let sub = rest; ; sub = (sub - 1) & rest) {
      total += count.get(sub | first) ?? 0;
      if (!sub) return total;
    }
  });
}

module.exports = { findNumOfValidWords };
