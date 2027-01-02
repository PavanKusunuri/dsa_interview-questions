function countGoodRectangles(rectangles) {
  const sides = rectangles.map((r) => Math.min(...r));
  const best = Math.max(...sides);
  return sides.filter((s) => s === best).length;
}

module.exports = { countGoodRectangles };
