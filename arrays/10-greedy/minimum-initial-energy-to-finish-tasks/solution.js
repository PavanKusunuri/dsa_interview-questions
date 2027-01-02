function minimumEffort(tasks) {
  return [...tasks]
    .sort((a, b) => a[1] - a[0] - (b[1] - b[0]))
    .reduce((need, [actual, minimum]) => Math.max(need + actual, minimum), 0);
}

module.exports = { minimumEffort };
