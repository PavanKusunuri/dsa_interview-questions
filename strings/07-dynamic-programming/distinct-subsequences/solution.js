function numDistinct(s, t) {
  const ways = [1, ...new Array(t.length).fill(0)];
  for (const c of s) {
    for (let j = t.length; j > 0; j--) {
      if (c === t[j - 1]) ways[j] += ways[j - 1];
    }
  }
  return ways[t.length];
}

module.exports = { numDistinct };
