function getDistances(arr) {
  const places = new Map();
  arr.forEach((x, i) => {
    if (!places.has(x)) places.set(x, []);
    places.get(x).push(i);
  });
  const result = new Array(arr.length).fill(0);
  for (const indices of places.values()) {
    const total = indices.reduce((a, b) => a + b, 0);
    let before = 0;
    indices.forEach((i, k) => {
      result[i] = i * k - before + (total - before - i) - i * (indices.length - k - 1);
      before += i;
    });
  }
  return result;
}

module.exports = { getDistances };
