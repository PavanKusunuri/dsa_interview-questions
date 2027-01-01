function maxProduct(words) {
  const masks = [];
  let best = 0;
  for (const word of words) {
    let mask = 0;
    for (const c of word) mask |= 1 << (c.charCodeAt(0) - 97);
    for (const [other, length] of masks) {
      if (!(mask & other)) best = Math.max(best, word.length * length);
    }
    masks.push([mask, word.length]);
  }
  return best;
}

module.exports = { maxProduct };
