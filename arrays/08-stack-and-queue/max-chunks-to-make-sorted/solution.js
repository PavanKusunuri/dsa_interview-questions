function maxChunksToSorted(arr) {
  let top = 0;
  return arr.reduce((count, x, i) => {
    top = Math.max(top, x);
    return count + (top === i ? 1 : 0);
  }, 0);
}

module.exports = { maxChunksToSorted };
