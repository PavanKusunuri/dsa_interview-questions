function minGenerations(points, target) {
  const encode = (x, y, z) => x * 49 + y * 7 + z;
  const known = new Set(points.map((p) => encode(...p)));
  const list = points.map((p) => [...p]);
  const goal = encode(...target);
  let step = 0;
  while (!known.has(goal)) {
    const count = list.length;
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const middle = [0, 1, 2].map((d) => (list[i][d] + list[j][d]) >> 1);
        const key = encode(...middle);
        if (known.has(key)) continue;
        known.add(key);
        list.push(middle);
      }
    }
    if (list.length === count) return -1;
    step++;
  }
  return step;
}

module.exports = { minGenerations };
