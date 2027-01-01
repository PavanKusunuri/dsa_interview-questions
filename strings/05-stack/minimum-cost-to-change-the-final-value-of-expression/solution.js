function minOperationsToFlip(expression) {
  const combine = (a, b, op) => {
    const asOr = [a[0] + b[0], Math.min(a[1], b[1])];
    const asAnd = [Math.min(a[0], b[0]), a[1] + b[1]];
    const [keep, other] = op === '&' ? [asAnd, asOr] : [asOr, asAnd];
    return [Math.min(keep[0], other[0] + 1), Math.min(keep[1], other[1] + 1)];
  };
  const stack = [[null, null]];
  for (const c of expression) {
    if (c === '(') stack.push([null, null]);
    else if (c === '&' || c === '|') stack[stack.length - 1][1] = c;
    else {
      const value = c === ')' ? stack.pop()[0] : c === '0' ? [0, 1] : [1, 0];
      const top = stack[stack.length - 1];
      top[0] = top[0] === null ? value : combine(top[0], value, top[1]);
    }
  }
  return Math.max(...stack[0][0]);
}

module.exports = { minOperationsToFlip };
