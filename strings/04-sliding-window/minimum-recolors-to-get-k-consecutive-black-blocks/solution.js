function minimumRecolors(blocks, k) {
  let white = 0;
  let best = k;
  for (let i = 0; i < blocks.length; i++) {
    if (blocks[i] === 'W') white++;
    if (i >= k && blocks[i - k] === 'W') white--;
    if (i >= k - 1) best = Math.min(best, white);
  }
  return best;
}

module.exports = { minimumRecolors };
