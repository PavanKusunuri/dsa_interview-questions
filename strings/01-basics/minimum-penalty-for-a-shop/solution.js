function bestClosingTime(customers) {
  let penalty = 0;
  let best = 0;
  let hour = 0;
  for (let i = 0; i < customers.length; i++) {
    penalty += customers[i] === 'Y' ? -1 : 1;
    if (penalty < best) {
      best = penalty;
      hour = i + 1;
    }
  }
  return hour;
}

module.exports = { bestClosingTime };
