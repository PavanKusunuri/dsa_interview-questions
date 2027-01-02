function isPrintable(targetGrid) {
  const box = new Map();
  targetGrid.forEach((row, r) =>
    row.forEach((colour, c) => {
      const [top, left, bottom, right] = box.get(colour) ?? [r, c, r, c];
      box.set(colour, [Math.min(top, r), Math.min(left, c), Math.max(bottom, r), Math.max(right, c)]);
    })
  );
  const after = new Map();
  const waiting = new Map([...box.keys()].map((a) => [a, 0]));
  for (const [a, [top, left, bottom, right]] of box) {
    const inside = new Set();
    for (let r = top; r <= bottom; r++) for (let c = left; c <= right; c++) inside.add(targetGrid[r][c]);
    inside.delete(a);
    after.set(a, inside);
    for (const b of inside) waiting.set(b, waiting.get(b) + 1);
  }
  const ready = [...box.keys()].filter((a) => !waiting.get(a));
  for (const a of ready) {
    for (const b of after.get(a)) {
      waiting.set(b, waiting.get(b) - 1);
      if (!waiting.get(b)) ready.push(b);
    }
  }
  return ready.length === box.size;
}

module.exports = { isPrintable };
