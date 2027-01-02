function brightestPosition(lights) {
  const events = [];
  for (const [position, reach] of lights) events.push([position - reach, 1], [position + reach + 1, -1]);
  events.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  let best = 0;
  let current = 0;
  let answer = 0;
  for (const [x, change] of events) {
    current += change;
    if (current > best) [best, answer] = [current, x];
  }
  return answer;
}

module.exports = { brightestPosition };
