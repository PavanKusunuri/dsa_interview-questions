function findBuildings(heights) {
  let tallest = 0;
  const result = [];
  for (let i = heights.length - 1; i >= 0; i--) {
    if (heights[i] <= tallest) continue;
    result.push(i);
    tallest = heights[i];
  }
  return result.reverse();
}

module.exports = { findBuildings };
