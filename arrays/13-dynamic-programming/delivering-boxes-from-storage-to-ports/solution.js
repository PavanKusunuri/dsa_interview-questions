function boxDelivering(boxes, portsCount, maxBoxes, maxWeight) {
  const n = boxes.length;
  const weight = [0];
  for (const [, w] of boxes) weight.push(weight[weight.length - 1] + w);
  const changes = [0, 0];
  for (let i = 1; i < n; i++) changes.push(changes[i] + (boxes[i][0] !== boxes[i - 1][0] ? 1 : 0));
  changes.push(changes[n]);
  const window = [[0, -changes[1]]]; // [start, best[start] - changes[start + 1]]
  let head = 0;
  const best = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    while (i - window[head][0] > maxBoxes || weight[i] - weight[window[head][0]] > maxWeight) head++;
    best[i] = window[head][1] + changes[i] + 2;
    const value = best[i] - changes[i + 1];
    while (window.length > head && window[window.length - 1][1] >= value) window.pop();
    window.push([i, value]);
  }
  return best[n];
}

module.exports = { boxDelivering };
