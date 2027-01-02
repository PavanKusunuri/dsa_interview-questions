function mostVisitedPattern(username, timestamp, website) {
  const order = timestamp.map((_, i) => i).sort((a, b) => timestamp[a] - timestamp[b]);
  const visits = new Map();
  for (const i of order) {
    if (!visits.has(username[i])) visits.set(username[i], []);
    visits.get(username[i]).push(website[i]);
  }
  const count = new Map();
  for (const sites of visits.values()) {
    const seen = new Set();
    for (let i = 0; i < sites.length; i++) {
      for (let j = i + 1; j < sites.length; j++) {
        for (let k = j + 1; k < sites.length; k++) seen.add(`${sites[i]} ${sites[j]} ${sites[k]}`);
      }
    }
    for (const p of seen) count.set(p, (count.get(p) ?? 0) + 1);
  }
  let best = '';
  let most = 0;
  for (const [p, n] of count) {
    if (n > most || (n === most && p < best)) {
      best = p;
      most = n;
    }
  }
  return best.split(' ');
}

module.exports = { mostVisitedPattern };
