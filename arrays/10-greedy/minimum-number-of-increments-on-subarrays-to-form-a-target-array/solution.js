function minNumberOperations(target) {
  return target.reduce((total, x, i) => total + Math.max(0, x - (i ? target[i - 1] : 0)), 0);
}

module.exports = { minNumberOperations };
