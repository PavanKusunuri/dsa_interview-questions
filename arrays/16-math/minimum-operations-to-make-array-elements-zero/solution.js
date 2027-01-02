function minOperations(queries) {
  const digitsUpTo = (n) => {
    let total = 0;
    for (let power = 1; power <= n; power *= 4) total += n - power + 1;
    return total;
  };
  return queries.reduce((sum, [l, r]) => sum + Math.ceil((digitsUpTo(r) - digitsUpTo(l - 1)) / 2), 0);
}

module.exports = { minOperations };
