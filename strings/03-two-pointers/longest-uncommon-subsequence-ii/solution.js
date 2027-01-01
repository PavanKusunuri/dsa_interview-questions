function findLusLength(strs) {
  const isSub = (a, b) => {
    let i = 0;
    for (const c of b) {
      if (c === a[i]) i++;
    }
    return i === a.length;
  };
  let best = -1;
  strs.forEach((a, i) => {
    if (!strs.some((b, j) => i !== j && isSub(a, b))) best = Math.max(best, a.length);
  });
  return best;
}

module.exports = { findLusLength };
