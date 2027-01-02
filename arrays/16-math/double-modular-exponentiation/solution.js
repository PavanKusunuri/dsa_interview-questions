function getGoodIndices(variables, target) {
  const power = (base, exponent, mod) => {
    let result = 1 % mod;
    for (let i = 0; i < exponent; i++) result = (result * base) % mod;
    return result;
  };
  const good = [];
  variables.forEach(([a, b, c, m], i) => {
    if (power(power(a, b, 10), c, m) === target) good.push(i);
  });
  return good;
}

module.exports = { getGoodIndices };
