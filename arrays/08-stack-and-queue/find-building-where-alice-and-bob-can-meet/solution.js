// first index whose value is >= x
const lowerBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] < x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function leftmostBuildingQueries(heights, queries) {
  const result = new Array(queries.length).fill(-1);
  const pending = heights.map(() => []);
  queries.forEach(([p, q], index) => {
    const [a, b] = p < q ? [p, q] : [q, p];
    if (a === b || heights[a] < heights[b]) result[index] = b;
    else pending[b].push([index, heights[a]]);
  });
  const negated = [];
  const stack = [];
  for (let i = heights.length - 1; i >= 0; i--) {
    for (const [index, x] of pending[i]) {
      const at = lowerBound(negated, -x);
      if (at) result[index] = stack[at - 1];
    }
    while (stack.length && heights[stack[stack.length - 1]] <= heights[i]) {
      stack.pop();
      negated.pop();
    }
    stack.push(i);
    negated.push(-heights[i]);
  }
  return result;
}

module.exports = { leftmostBuildingQueries };
