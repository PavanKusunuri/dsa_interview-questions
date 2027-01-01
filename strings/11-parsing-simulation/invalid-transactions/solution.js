function invalidTransactions(transactions) {
  const parsed = transactions.map((t) => t.split(','));
  const byName = new Map();
  for (const [name, time, , city] of parsed) {
    if (!byName.has(name)) byName.set(name, []);
    byName.get(name).push([Number(time), city]);
  }
  return transactions.filter((_, i) => {
    const [name, time, amount, city] = parsed[i];
    return (
      Number(amount) > 1000 ||
      byName.get(name).some(([t, c]) => c !== city && Math.abs(t - Number(time)) <= 60)
    );
  });
}

module.exports = { invalidTransactions };
