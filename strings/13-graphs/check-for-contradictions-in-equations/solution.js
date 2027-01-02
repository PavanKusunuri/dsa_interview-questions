function checkContradictions(equations, values) {
  const parent = new Map();
  const weight = new Map();
  const find = (x) => {
    if (!parent.has(x)) {
      parent.set(x, x);
      weight.set(x, 1);
    }
    const up = parent.get(x);
    if (up !== x) {
      const root = find(up);
      if (up !== root) weight.set(x, weight.get(x) * weight.get(up));
      parent.set(x, root);
    }
    return parent.get(x);
  };
  for (let i = 0; i < equations.length; i++) {
    const [a, b] = equations[i];
    const rootA = find(a);
    const rootB = find(b);
    const ratioA = a === rootA ? 1 : weight.get(a);
    const ratioB = b === rootB ? 1 : weight.get(b);
    if (rootA !== rootB) {
      parent.set(rootA, rootB);
      weight.set(rootA, (values[i] * ratioB) / ratioA);
    } else if (Math.abs(ratioA / ratioB - values[i]) >= 1e-5) return true;
  }
  return false;
}

module.exports = { checkContradictions };
