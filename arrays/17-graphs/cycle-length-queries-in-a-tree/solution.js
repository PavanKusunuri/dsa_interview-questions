function cycleLengthQueries(n, queries) {
  return queries.map(([a, b]) => {
    let length = 1;
    for (; a !== b; length++) {
      if (a > b) a >>= 1;
      else b >>= 1;
    }
    return length;
  });
}

module.exports = { cycleLengthQueries };
