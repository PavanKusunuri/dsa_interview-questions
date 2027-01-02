function maxRequests(requests, k, window) {
  const recent = new Map();
  let kept = 0;
  for (const [user, time] of [...requests].sort((a, b) => a[1] - b[1])) {
    if (!recent.has(user)) recent.set(user, { times: [], head: 0 });
    const queue = recent.get(user);
    while (queue.head < queue.times.length && queue.times[queue.head] < time - window) queue.head++;
    if (queue.times.length - queue.head < k) {
      queue.times.push(time);
      kept++;
    }
  }
  return kept;
}

module.exports = { maxRequests };
