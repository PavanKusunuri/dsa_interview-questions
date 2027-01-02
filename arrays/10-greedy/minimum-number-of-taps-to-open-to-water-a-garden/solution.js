function minTaps(n, ranges) {
  const reach = new Array(n + 1).fill(0);
  ranges.forEach((r, i) => {
    const left = Math.max(0, i - r);
    reach[left] = Math.max(reach[left], i + r);
  });
  let taps = 0;
  let end = 0;
  let farthest = 0;
  for (let i = 0; i < n; i++) {
    farthest = Math.max(farthest, reach[i]);
    if (i === end) {
      if (farthest <= i) return -1;
      taps++;
      end = farthest;
    }
  }
  return taps;
}

module.exports = { minTaps };
