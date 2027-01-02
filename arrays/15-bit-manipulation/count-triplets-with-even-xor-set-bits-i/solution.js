function tripletCount(a, b, c) {
  let ways = [1, 0];
  for (const array of [a, b, c]) {
    const odd = array.filter((x) => [...x.toString(2)].filter((d) => d === '1').length % 2).length;
    const even = array.length - odd;
    ways = [ways[0] * even + ways[1] * odd, ways[0] * odd + ways[1] * even];
  }
  return ways[0];
}

module.exports = { tripletCount };
