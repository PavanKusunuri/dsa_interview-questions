function canSeePersonsCount(heights) {
  const result = new Array(heights.length).fill(0);
  const stack = [];
  for (let i = heights.length - 1; i >= 0; i--) {
    while (stack.length && stack[stack.length - 1] < heights[i]) {
      stack.pop();
      result[i]++;
    }
    if (stack.length) result[i]++;
    stack.push(heights[i]);
  }
  return result;
}

module.exports = { canSeePersonsCount };
