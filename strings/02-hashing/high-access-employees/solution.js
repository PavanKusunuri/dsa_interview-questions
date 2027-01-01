function findHighAccessEmployees(accessTimes) {
  const times = new Map();
  for (const [name, t] of accessTimes) {
    if (!times.has(name)) times.set(name, []);
    times.get(name).push(Number(t.slice(0, 2)) * 60 + Number(t.slice(2)));
  }
  const result = [];
  for (const [name, used] of times) {
    used.sort((a, b) => a - b);
    if (used.some((t, i) => i >= 2 && t - used[i - 2] < 60)) result.push(name);
  }
  return result;
}

module.exports = { findHighAccessEmployees };
