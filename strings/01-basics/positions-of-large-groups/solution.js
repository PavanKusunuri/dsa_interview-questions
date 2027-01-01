function largeGroupPositions(s) {
  const result = [];
  for (let i = 1, start = 0; i <= s.length; i++) {
    if (i === s.length || s[i] !== s[start]) {
      if (i - start >= 3) result.push([start, i - 1]);
      start = i;
    }
  }
  return result;
}

module.exports = { largeGroupPositions };
