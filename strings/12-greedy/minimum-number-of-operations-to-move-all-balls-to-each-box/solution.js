function minOperationsBoxes(boxes) {
  const n = boxes.length;
  const result = new Array(n).fill(0);
  for (let i = 0, balls = 0, cost = 0; i < n; i++) {
    cost += balls;
    result[i] += cost;
    if (boxes[i] === '1') balls++;
  }
  for (let i = n - 1, balls = 0, cost = 0; i >= 0; i--) {
    cost += balls;
    result[i] += cost;
    if (boxes[i] === '1') balls++;
  }
  return result;
}

module.exports = { minOperationsBoxes };
