function outerTrees(trees) {
  const points = [...trees].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const chain = (sequence) => {
    const hull = [];
    for (const p of sequence) {
      while (hull.length > 1) {
        const [a, b] = [hull[hull.length - 2], hull[hull.length - 1]];
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) >= 0) break;
        hull.pop();
      }
      hull.push(p);
    }
    return hull;
  };
  return [...new Set([...chain(points), ...chain([...points].reverse())])];
}

module.exports = { outerTrees };
