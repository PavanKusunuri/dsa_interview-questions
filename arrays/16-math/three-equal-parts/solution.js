function threeEqualParts(arr) {
  const ones = [];
  arr.forEach((bit, i) => bit && ones.push(i));
  if (!ones.length) return [0, 2];
  if (ones.length % 3) return [-1, -1];
  const third = ones.length / 3;
  const [a, b, c] = [ones[0], ones[third], ones[2 * third]];
  const size = arr.length - c;
  for (let i = 0; i < size; i++) {
    if (arr[a + i] !== arr[c + i] || arr[b + i] !== arr[c + i]) return [-1, -1];
  }
  return [a + size - 1, b + size];
}

module.exports = { threeEqualParts };
