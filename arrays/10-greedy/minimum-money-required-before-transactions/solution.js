function minimumMoney(transactions) {
  let losses = 0;
  let peak = 0;
  for (const [cost, back] of transactions) {
    losses += Math.max(0, cost - back);
    peak = Math.max(peak, Math.min(cost, back));
  }
  return losses + peak;
}

module.exports = { minimumMoney };
