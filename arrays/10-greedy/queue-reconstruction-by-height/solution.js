function reconstructQueue(people) {
  const queue = [];
  for (const [h, k] of [...people].sort((a, b) => b[0] - a[0] || a[1] - b[1])) queue.splice(k, 0, [h, k]);
  return queue;
}

module.exports = { reconstructQueue };
