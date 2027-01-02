function triangleType(nums) {
  const [a, b, c] = [...nums].sort((x, y) => x - y);
  if (a + b <= c) return 'none';
  return ['equilateral', 'isosceles', 'scalene'][new Set(nums).size - 1];
}

module.exports = { triangleType };
