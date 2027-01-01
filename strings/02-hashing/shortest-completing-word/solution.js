function shortestCompletingWord(licensePlate, words) {
  const need = licensePlate.toLowerCase().replace(/[^a-z]/g, '');
  const covers = (word) => {
    const pool = [...word];
    return [...need].every((c) => {
      const i = pool.indexOf(c);
      if (i < 0) return false;
      pool.splice(i, 1);
      return true;
    });
  };
  return words.filter(covers).reduce((best, w) => (w.length < best.length ? w : best));
}

module.exports = { shortestCompletingWord };
