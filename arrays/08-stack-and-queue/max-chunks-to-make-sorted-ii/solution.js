function maxChunksToSorted(arr) {
  const maxima = [];
  for (const x of arr) {
    let top = x;
    while (maxima.length && maxima[maxima.length - 1] > x) top = Math.max(top, maxima.pop());
    maxima.push(top);
  }
  return maxima.length;
}

module.exports = { maxChunksToSorted };
