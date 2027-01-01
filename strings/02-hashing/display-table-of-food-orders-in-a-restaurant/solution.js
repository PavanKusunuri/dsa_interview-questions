function displayTable(orders) {
  const tables = new Map();
  const foods = new Set();
  for (const [, table, food] of orders) {
    const key = Number(table);
    if (!tables.has(key)) tables.set(key, new Map());
    tables.get(key).set(food, (tables.get(key).get(food) ?? 0) + 1);
    foods.add(food);
  }
  const names = [...foods].sort();
  const rows = [...tables.keys()]
    .sort((a, b) => a - b)
    .map((t) => [String(t), ...names.map((f) => String(tables.get(t).get(f) ?? 0))]);
  return [['Table', ...names], ...rows];
}

module.exports = { displayTable };
