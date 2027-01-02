const matches = (a, b) => [...a].filter((c, i) => c === b[i]).length;

function findSecretWord(words, master) {
  // LeetCode passes a Master with guess(); a plain function works too
  const guess = typeof master === 'function' ? master : (word) => master.guess(word);
  let candidates = [...words];
  while (candidates.length) {
    let best = null;
    let bestWorst = Infinity;
    for (const word of candidates) {
      const groups = new Array(word.length + 1).fill(0);
      for (const other of candidates) if (other !== word) groups[matches(word, other)]++;
      const worst = Math.max(...groups);
      if (worst < bestWorst) {
        best = word;
        bestWorst = worst;
      }
    }
    const score = guess(best);
    if (score === best.length) return best;
    candidates = candidates.filter((w) => w !== best && matches(best, w) === score);
  }
  return '';
}

function guessTheWord(words, secret) {
  return findSecretWord(words, (word) => matches(word, secret));
}

module.exports = { guessTheWord, findSecretWord };
