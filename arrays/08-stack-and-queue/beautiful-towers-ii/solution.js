function maximumSumOfHeights(maxHeights) {
  const sums = (values) => {
    const stack = [];
    let total = 0;
    return values.map((h, i) => {
      while (stack.length && values[stack[stack.length - 1]] > h) {
        const j = stack.pop();
        total -= values[j] * (j - (stack.length ? stack[stack.length - 1] : -1));
      }
      total += h * (i - (stack.length ? stack[stack.length - 1] : -1));
      stack.push(i);
      return total;
    });
  };
  const left = sums(maxHeights);
  const right = sums([...maxHeights].reverse()).reverse();
  return maxHeights.reduce((best, h, i) => Math.max(best, left[i] + right[i] - h), 0);
}

module.exports = { maximumSumOfHeights };
