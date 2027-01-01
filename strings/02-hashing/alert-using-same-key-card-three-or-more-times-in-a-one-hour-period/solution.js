function alertNames(keyName, keyTime) {
  const times = new Map();
  keyName.forEach((name, i) => {
    const [h, m] = keyTime[i].split(':').map(Number);
    if (!times.has(name)) times.set(name, []);
    times.get(name).push(h * 60 + m);
  });
  const result = [];
  for (const [name, used] of times) {
    used.sort((a, b) => a - b);
    if (used.some((t, i) => i >= 2 && t - used[i - 2] <= 60)) result.push(name);
  }
  return result.sort();
}

module.exports = { alertNames };
