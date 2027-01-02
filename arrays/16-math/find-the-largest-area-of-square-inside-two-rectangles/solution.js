function largestSquareArea(bottomLeft, topRight) {
  let best = 0;
  for (let i = 0; i < bottomLeft.length; i++) {
    for (let j = i + 1; j < bottomLeft.length; j++) {
      const width = Math.min(topRight[i][0], topRight[j][0]) - Math.max(bottomLeft[i][0], bottomLeft[j][0]);
      const height = Math.min(topRight[i][1], topRight[j][1]) - Math.max(bottomLeft[i][1], bottomLeft[j][1]);
      best = Math.max(best, Math.min(width, height));
    }
  }
  return best * best;
}

module.exports = { largestSquareArea };
