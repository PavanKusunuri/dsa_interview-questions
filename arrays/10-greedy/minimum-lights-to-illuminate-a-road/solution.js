function minLights(lights) {
  const n = lights.length;
  const change = new Array(n + 1).fill(0);
  lights.forEach((v, i) => {
    if (!v) return;
    change[Math.max(0, i - v)]++;
    change[Math.min(n, i + v + 1)]--;
  });
  const covered = [change[0]];
  for (let i = 1; i < n; i++) covered.push(covered[i - 1] + change[i]);
  let added = 0;
  for (let i = 0; i < n; ) {
    if (covered[i]) i++;
    else {
      added++;
      i += 3;
    }
  }
  return added;
}

module.exports = { minLights };
