function exclusiveTime(n, logs) {
  const result = new Array(n).fill(0);
  const stack = [];
  let previous = 0;
  for (const log of logs) {
    const [id, kind, stamp] = log.split(':');
    const time = Number(stamp);
    if (kind === 'start') {
      if (stack.length) result[stack[stack.length - 1]] += time - previous;
      stack.push(Number(id));
      previous = time;
    } else {
      result[stack.pop()] += time - previous + 1;
      previous = time + 1;
    }
  }
  return result;
}

module.exports = { exclusiveTime };
