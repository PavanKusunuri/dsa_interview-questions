function sampleStats(count) {
  const size = count.reduce((a, b) => a + b, 0);
  let low = -1;
  let high = 0;
  let total = 0;
  let mode = 0;
  let seen = 0;
  let first = -1;
  let second = -1;
  for (let v = 0; v < 256; v++) {
    if (count[v]) {
      if (low < 0) low = v;
      high = v;
    }
    total += v * count[v];
    if (count[v] > count[mode]) mode = v;
    seen += count[v];
    if (first < 0 && seen >= Math.floor((size + 1) / 2)) first = v;
    if (second < 0 && seen >= Math.floor(size / 2) + 1) second = v;
  }
  return [low, high, total / size, (first + second) / 2, mode];
}

module.exports = { sampleStats };
