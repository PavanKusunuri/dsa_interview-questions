function maxHeight(cuboids) {
  const boxes = cuboids.map((c) => [...c].sort((a, b) => a - b));
  boxes.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
  const best = [];
  boxes.forEach((box, i) => {
    let below = 0;
    for (let j = 0; j < i; j++) {
      if (boxes[j].every((side, k) => side <= box[k])) below = Math.max(below, best[j]);
    }
    best.push(below + box[2]);
  });
  return Math.max(...best);
}

module.exports = { maxHeight };
