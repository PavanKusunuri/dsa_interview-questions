function averageWaitingTime(customers) {
  let free = 0;
  let total = 0;
  for (const [arrival, time] of customers) {
    free = Math.max(free, arrival) + time;
    total += free - arrival;
  }
  return total / customers.length;
}

module.exports = { averageWaitingTime };
