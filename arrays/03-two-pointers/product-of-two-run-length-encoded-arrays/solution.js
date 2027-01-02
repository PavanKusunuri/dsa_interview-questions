function findRleArray(encoded1, encoded2) {
  const result = [];
  let j = 0;
  let remaining = encoded2[0][1];
  for (let [value, times] of encoded1) {
    while (times) {
      const step = Math.min(times, remaining);
      const product = value * encoded2[j][0];
      const last = result[result.length - 1];
      if (last && last[0] === product) last[1] += step;
      else result.push([product, step]);
      times -= step;
      remaining -= step;
      if (!remaining && j + 1 < encoded2.length) remaining = encoded2[++j][1];
    }
  }
  return result;
}

module.exports = { findRleArray };
