function minCostGoodCaption(caption) {
  const n = caption.length;
  if (n < 3) return '';
  const codes = [...caption].map((c) => c.charCodeAt(0) - 97);
  const table = new Array(n + 1);
  table[n] = Array.from({ length: 26 }, () => [Infinity, Infinity, 0]);
  for (let i = n - 1; i >= 0; i--) {
    const next = table[i + 1];
    const change = next.map((row, d) => Math.abs(codes[i] - d) + row[0]);
    let first = 0;
    for (let d = 1; d < 26; d++) if (change[d] < change[first]) first = d;
    let second = Infinity;
    for (let d = 0; d < 26; d++) if (d !== first) second = Math.min(second, change[d]);
    table[i] = next.map((row, c) => {
      const stay = Math.abs(codes[i] - c);
      return [stay + row[1], stay + row[2], Math.min(stay + row[2], c === first ? second : change[first])];
    });
  }
  let result = '';
  let letter = -1;
  let run = 3;
  for (let i = 0; i < n; i++) {
    let best = Infinity;
    let choice = null;
    for (let d = 0; d < 26; d++) {
      let newRun;
      if (d === letter) newRun = Math.min(run + 1, 3);
      else if (run === 3) newRun = 1;
      else continue;
      const value = Math.abs(codes[i] - d) + table[i + 1][d][newRun - 1];
      if (value < best) {
        best = value;
        choice = [d, newRun];
      }
    }
    [letter, run] = choice;
    result += String.fromCharCode(97 + letter);
  }
  return result;
}

module.exports = { minCostGoodCaption };
