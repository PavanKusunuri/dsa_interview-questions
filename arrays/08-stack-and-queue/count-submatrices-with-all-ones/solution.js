function numSubmat(mat) {
  const heights = new Array(mat[0].length).fill(0);
  let total = 0;
  for (const row of mat) {
    const stack = []; // [column, height, count of rectangles ending there]
    row.forEach((v, c) => {
      heights[c] = v ? heights[c] + 1 : 0;
      while (stack.length && stack[stack.length - 1][1] >= heights[c]) stack.pop();
      const top = stack[stack.length - 1];
      const count = (top ? top[2] : 0) + heights[c] * (c - (top ? top[0] : -1));
      stack.push([c, heights[c], count]);
      total += count;
    });
  }
  return total;
}

module.exports = { numSubmat };
