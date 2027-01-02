function minimumAbsDifference(arr) {
  const s = [...arr].sort((a, b) => a - b);
  let least = Infinity;
  let pairs = [];
  for (let i = 1; i < s.length; i++) {
    const d = s[i] - s[i - 1];
    if (d < least) {
      least = d;
      pairs = [];
    }
    if (d === least) pairs.push([s[i - 1], s[i]]);
  }
  return pairs;
}

module.exports = { minimumAbsDifference };
