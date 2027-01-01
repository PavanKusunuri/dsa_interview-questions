class WordDistance {
  constructor(words) {
    this.positions = new Map();
    words.forEach((word, i) => {
      if (!this.positions.has(word)) this.positions.set(word, []);
      this.positions.get(word).push(i);
    });
  }

  shortest(word1, word2) {
    const a = this.positions.get(word1);
    const b = this.positions.get(word2);
    let i = 0;
    let j = 0;
    let best = Infinity;
    while (i < a.length && j < b.length) {
      best = Math.min(best, Math.abs(a[i] - b[j]));
      if (a[i] < b[j]) i++;
      else j++;
    }
    return best;
  }
}

module.exports = { WordDistance };
