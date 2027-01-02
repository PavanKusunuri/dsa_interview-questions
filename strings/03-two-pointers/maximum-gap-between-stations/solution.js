function maximumGap(skill, station) {
  const n = skill.length;
  const latest = new Array(n);
  let j = station.length;
  for (let i = n - 1; i >= 0; i--) {
    j = station.lastIndexOf(skill[i], j - 1);
    latest[i] = j;
  }
  let best = 0;
  let earliest = -1;
  for (let i = 0; i + 1 < n; i++) {
    earliest = station.indexOf(skill[i], earliest + 1);
    best = Math.max(best, latest[i + 1] - earliest);
  }
  return best;
}

module.exports = { maximumGap };
