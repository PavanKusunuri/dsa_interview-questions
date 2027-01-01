function maxDepth(s) {
  let depth = 0;
  let best = 0;
  for (const c of s) {
    if (c === '(') best = Math.max(best, ++depth);
    else if (c === ')') depth--;
  }
  return best;
}

module.exports = { maxDepth };
