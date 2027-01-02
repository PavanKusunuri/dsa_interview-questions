function timeRequiredToBuy(tickets, k) {
  return tickets.reduce((total, t, i) => total + Math.min(t, tickets[k] - (i > k ? 1 : 0)), 0);
}

module.exports = { timeRequiredToBuy };
