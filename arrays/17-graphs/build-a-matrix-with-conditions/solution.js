function buildMatrix(k, rowConditions, colConditions) {
  const order = (conditions) => {
    const following = Array.from({ length: k + 1 }, () => []);
    const waiting = new Array(k + 1).fill(0);
    for (const [a, b] of conditions) {
      following[a].push(b);
      waiting[b]++;
    }
    const ready = [];
    for (let v = 1; v <= k; v++) if (!waiting[v]) ready.push(v);
    for (const v of ready) {
      for (const w of following[v]) if (!--waiting[w]) ready.push(w);
    }
    return ready;
  };
  const rows = order(rowConditions);
  const cols = order(colConditions);
  if (rows.length < k || cols.length < k) return [];
  const column = new Map(cols.map((v, i) => [v, i]));
  return rows.map((v) => {
    const row = new Array(k).fill(0);
    row[column.get(v)] = v;
    return row;
  });
}

module.exports = { buildMatrix };
