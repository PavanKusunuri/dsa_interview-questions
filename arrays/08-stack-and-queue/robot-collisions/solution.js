function survivedRobotsHealths(positions, healths, directions) {
  const health = [...healths];
  const stack = [];
  for (const i of positions.map((_, i) => i).sort((a, b) => positions[a] - positions[b])) {
    if (directions[i] === 'R') {
      stack.push(i);
      continue;
    }
    while (stack.length && health[i]) {
      const top = stack[stack.length - 1];
      if (health[top] < health[i]) {
        health[top] = 0;
        health[i]--;
        stack.pop();
      } else if (health[top] > health[i]) {
        health[top]--;
        health[i] = 0;
      } else {
        health[top] = health[i] = 0;
        stack.pop();
      }
    }
  }
  return health.filter(Boolean);
}

module.exports = { survivedRobotsHealths };
