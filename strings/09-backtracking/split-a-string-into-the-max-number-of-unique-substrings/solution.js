function maxUniqueSplit(s) {
  const used = new Set();
  let best = 0;
  const backtrack = (start) => {
    if (used.size + s.length - start <= best) return;
    if (start === s.length) {
      best = used.size;
      return;
    }
    for (let end = start + 1; end <= s.length; end++) {
      const piece = s.slice(start, end);
      if (used.has(piece)) continue;
      used.add(piece);
      backtrack(end);
      used.delete(piece);
    }
  };
  backtrack(0);
  return best;
}

module.exports = { maxUniqueSplit };
