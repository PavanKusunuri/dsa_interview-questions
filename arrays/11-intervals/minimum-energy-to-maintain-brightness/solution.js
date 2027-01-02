function minEnergy(n, brightness, intervals) {
  let total = 0;
  let end = -1;
  for (const [start, stop] of [...intervals].sort((a, b) => a[0] - b[0])) {
    if (stop <= end) continue;
    total += stop - Math.max(start, end + 1) + 1;
    end = stop;
  }
  return total * Math.ceil(brightness / 3);
}

module.exports = { minEnergy };
