function dailyTemperatures(temperatures) {
  const result = new Array(temperatures.length).fill(0);
  const stack = [];
  temperatures.forEach((t, i) => {
    while (stack.length && temperatures[stack[stack.length - 1]] < t) {
      const j = stack.pop();
      result[j] = i - j;
    }
    stack.push(i);
  });
  return result;
}

module.exports = { dailyTemperatures };
