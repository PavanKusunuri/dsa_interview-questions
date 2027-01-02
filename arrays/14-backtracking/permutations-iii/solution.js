function permute(n) {
  const result = [];
  const path = [];
  const used = new Set();
  const extend = () => {
    if (path.length === n) {
      result.push([...path]);
      return;
    }
    for (let x = 1; x <= n; x++) {
      if (used.has(x) || (path.length && (path[path.length - 1] + x) % 2 === 0)) continue;
      used.add(x);
      path.push(x);
      extend();
      path.pop();
      used.delete(x);
    }
  };
  extend();
  return result;
}

module.exports = { permute };
