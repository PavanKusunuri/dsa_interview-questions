function totalSteps(nums) {
  const stack = []; // [value, round in which it is removed]
  let best = 0;
  for (const x of nums) {
    let steps = 0;
    while (stack.length && stack[stack.length - 1][0] <= x) steps = Math.max(steps, stack.pop()[1]);
    steps = stack.length ? steps + 1 : 0;
    best = Math.max(best, steps);
    stack.push([x, steps]);
  }
  return best;
}

module.exports = { totalSteps };
