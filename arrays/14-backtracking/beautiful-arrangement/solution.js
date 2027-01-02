function countArrangement(n) {
  const ways = new Array(1 << n).fill(0);
  ways[0] = 1;
  for (let mask = 0; mask < ways.length; mask++) {
    const position = mask.toString(2).split('1').length;
    for (let x = 1; x <= n; x++) {
      const bit = 1 << (x - 1);
      if (!(mask & bit) && (x % position === 0 || position % x === 0)) ways[mask | bit] += ways[mask];
    }
  }
  return ways[ways.length - 1];
}

module.exports = { countArrangement };
