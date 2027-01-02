function maxSpending(values) {
  return values
    .flat()
    .sort((a, b) => a - b)
    .reduce((total, v, i) => total + v * (i + 1), 0);
}

module.exports = { maxSpending };
