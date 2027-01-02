function average(salary) {
  const total = salary.reduce((a, b) => a + b, 0);
  return (total - Math.min(...salary) - Math.max(...salary)) / (salary.length - 2);
}

module.exports = { average };
