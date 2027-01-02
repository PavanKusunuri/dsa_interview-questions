function countServers(n, logs, x, queries) {
  const events = [...logs].sort((a, b) => a[1] - b[1]);
  const result = new Array(queries.length).fill(0);
  const busy = new Map();
  let left = 0;
  let right = 0;
  for (const i of queries.map((_, i) => i).sort((a, b) => queries[a] - queries[b])) {
    const end = queries[i];
    for (; right < events.length && events[right][1] <= end; right++) {
      busy.set(events[right][0], (busy.get(events[right][0]) ?? 0) + 1);
    }
    for (; left < right && events[left][1] < end - x; left++) {
      const server = events[left][0];
      busy.set(server, busy.get(server) - 1);
      if (!busy.get(server)) busy.delete(server);
    }
    result[i] = n - busy.size;
  }
  return result;
}

module.exports = { countServers };
