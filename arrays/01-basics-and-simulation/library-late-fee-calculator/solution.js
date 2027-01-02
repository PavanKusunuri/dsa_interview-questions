function lateFee(daysLate) {
  return daysLate.reduce((total, d) => total + (d === 1 ? 1 : d <= 5 ? 2 * d : 3 * d), 0);
}

module.exports = { lateFee };
