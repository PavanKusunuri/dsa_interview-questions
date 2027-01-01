function numSmallerByFrequency(queries, words) {
  const score = (s) => {
    const least = [...s].sort()[0];
    return [...s].filter((c) => c === least).length;
  };
  const scores = words.map(score).sort((a, b) => a - b);
  return queries.map((q) => {
    const value = score(q);
    let low = 0;
    let high = scores.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (scores[mid] <= value) low = mid + 1;
      else high = mid;
    }
    return scores.length - low;
  });
}

module.exports = { numSmallerByFrequency };
