function platesBetweenCandles(s, queries) {
  const n = s.length;
  const plates = [0];
  const left = [];
  let last = -1;
  for (let i = 0; i < n; i++) {
    plates.push(plates[i] + (s[i] === '*' ? 1 : 0));
    if (s[i] === '|') last = i;
    left.push(last);
  }
  const right = new Array(n);
  for (let i = n - 1, upcoming = n; i >= 0; i--) {
    if (s[i] === '|') upcoming = i;
    right[i] = upcoming;
  }
  return queries.map(([a, b]) => (right[a] < left[b] ? plates[left[b]] - plates[right[a]] : 0));
}

module.exports = { platesBetweenCandles };
