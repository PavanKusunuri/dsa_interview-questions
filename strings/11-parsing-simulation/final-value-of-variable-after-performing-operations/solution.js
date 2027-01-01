function finalValueAfterOperations(operations) {
  return operations.reduce((x, op) => x + (op[1] === '+' ? 1 : -1), 0);
}

module.exports = { finalValueAfterOperations };
