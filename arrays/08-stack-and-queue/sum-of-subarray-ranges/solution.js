function subArrayRanges(nums) {
  const sumOfMaximums = (values) => {
    const stack = [];
    let result = 0;
    for (let i = 0; i <= values.length; i++) {
      const x = i < values.length ? values[i] : Infinity;
      while (stack.length && values[stack[stack.length - 1]] < x) {
        const j = stack.pop();
        const left = stack.length ? stack[stack.length - 1] : -1;
        result += values[j] * (j - left) * (i - j);
      }
      stack.push(i);
    }
    return result;
  };
  return sumOfMaximums(nums) + sumOfMaximums(nums.map((x) => -x));
}

module.exports = { subArrayRanges };
