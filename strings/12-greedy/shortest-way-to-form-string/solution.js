function shortestWay(source, target) {
  let passes = 0;
  let i = 0;
  while (i < target.length) {
    const start = i;
    for (const c of source) if (c === target[i]) i++;
    if (i === start) return -1;
    passes++;
  }
  return passes;
}

module.exports = { shortestWay };
