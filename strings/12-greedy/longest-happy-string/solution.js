function longestDiverseString(a, b, c) {
  const left = { a, b, c };
  let result = '';
  while (true) {
    const order = Object.keys(left).sort((x, y) => left[y] - left[x] || (x < y ? -1 : 1));
    const letter = order.find((x) => left[x] && !result.endsWith(x + x));
    if (!letter) return result;
    result += letter;
    left[letter]--;
  }
}

module.exports = { longestDiverseString };
