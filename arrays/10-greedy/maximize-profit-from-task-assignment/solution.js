function maxProfit(workers, tasks) {
  const bySkill = new Map();
  for (const [skill, profit] of tasks) {
    if (!bySkill.has(skill)) bySkill.set(skill, []);
    bySkill.get(skill).push(profit);
  }
  for (const profits of bySkill.values()) profits.sort((a, b) => a - b);
  let total = 0;
  for (const w of workers) if (bySkill.get(w)?.length) total += bySkill.get(w).pop();
  return total + Math.max(0, ...[...bySkill.values()].map((p) => (p.length ? p[p.length - 1] : 0)));
}

module.exports = { maxProfit };
