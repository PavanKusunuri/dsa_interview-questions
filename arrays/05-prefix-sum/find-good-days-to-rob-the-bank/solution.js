function goodDaysToRobBank(security, time) {
  const n = security.length;
  const before = new Array(n).fill(0);
  const after = new Array(n).fill(0);
  for (let i = 1; i < n; i++) if (security[i] <= security[i - 1]) before[i] = before[i - 1] + 1;
  for (let i = n - 2; i >= 0; i--) if (security[i] <= security[i + 1]) after[i] = after[i + 1] + 1;
  const result = [];
  for (let i = 0; i < n; i++) if (before[i] >= time && after[i] >= time) result.push(i);
  return result;
}

module.exports = { goodDaysToRobBank };
