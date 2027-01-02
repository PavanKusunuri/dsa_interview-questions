function maximumPopulation(logs) {
  const change = new Array(101).fill(0);
  for (const [birth, death] of logs) {
    change[birth - 1950]++;
    change[death - 1950]--;
  }
  let alive = 0;
  let best = 0;
  let year = 1950;
  change.forEach((d, i) => {
    alive += d;
    if (alive > best) {
      best = alive;
      year = 1950 + i;
    }
  });
  return year;
}

module.exports = { maximumPopulation };
