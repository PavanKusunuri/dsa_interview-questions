// LeetCode's JavaScript template spells this with a capital G
function GetImportance(employees, id) {
  // LeetCode passes objects; the tests here pass [id, importance, subordinates]
  const rows = employees.map((e) => (Array.isArray(e) ? e : [e.id, e.importance, e.subordinates]));
  const byId = new Map(rows.map((e) => [e[0], e]));
  const stack = [id];
  let total = 0;
  while (stack.length) {
    const [, importance, reports] = byId.get(stack.pop());
    total += importance;
    stack.push(...reports);
  }
  return total;
}

module.exports = { getImportance:GetImportance };
