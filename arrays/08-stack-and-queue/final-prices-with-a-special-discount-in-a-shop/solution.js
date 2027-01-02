function finalPrices(prices) {
  const result = [...prices];
  const stack = [];
  prices.forEach((p, i) => {
    while (stack.length && prices[stack[stack.length - 1]] >= p) result[stack.pop()] -= p;
    stack.push(i);
  });
  return result;
}

module.exports = { finalPrices };
