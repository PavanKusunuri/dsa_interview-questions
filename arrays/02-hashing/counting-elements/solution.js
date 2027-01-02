function countElements(arr) {
  const present = new Set(arr);
  return arr.filter((x) => present.has(x + 1)).length;
}

module.exports = { countElements };
