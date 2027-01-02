function buildArray(target, n) {
  const operations = [];
  let current = 1;
  for (const value of target) {
    while (current++ < value) operations.push('Push', 'Pop');
    operations.push('Push');
  }
  return operations;
}

module.exports = { buildArray };
