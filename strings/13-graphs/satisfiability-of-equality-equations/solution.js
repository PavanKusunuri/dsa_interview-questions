function equationsPossible(equations) {
  const parent = {};
  const find = (x) => {
    while ((parent[x] ?? x) !== x) x = parent[x];
    return x;
  };
  for (const e of equations) {
    if (e[1] === '=') parent[find(e[0])] = find(e[3]);
  }
  return equations.every((e) => e[1] === '=' || find(e[0]) !== find(e[3]));
}

module.exports = { equationsPossible };
