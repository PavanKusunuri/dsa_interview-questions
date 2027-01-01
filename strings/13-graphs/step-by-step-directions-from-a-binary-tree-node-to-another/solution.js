function getDirections(values, startValue, destValue) {
  const path = new Map([[0, '']]);
  const queue = [0];
  for (let head = 0, i = 1; head < queue.length; head++) {
    for (const move of 'LR') {
      if (i < values.length && values[i] !== null) {
        path.set(i, path.get(queue[head]) + move);
        queue.push(i);
      }
      i++;
    }
  }
  const a = path.get(values.indexOf(startValue));
  const b = path.get(values.indexOf(destValue));
  let common = 0;
  while (common < Math.min(a.length, b.length) && a[common] === b[common]) common++;
  return 'U'.repeat(a.length - common) + b.slice(common);
}

module.exports = { getDirections };
