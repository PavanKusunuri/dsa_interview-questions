function nearestValidPoint(x, y, points) {
  let best = Infinity;
  let answer = -1;
  points.forEach(([a, b], i) => {
    const distance = Math.abs(a - x) + Math.abs(b - y);
    if ((a === x || b === y) && distance < best) {
      best = distance;
      answer = i;
    }
  });
  return answer;
}

module.exports = { nearestValidPoint };
