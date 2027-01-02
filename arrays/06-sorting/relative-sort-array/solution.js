function relativeSortArray(arr1, arr2) {
  const rank = new Map(arr2.map((v, i) => [v, i]));
  const order = (x) => rank.get(x) ?? arr2.length;
  return [...arr1].sort((a, b) => order(a) - order(b) || a - b);
}

module.exports = { relativeSortArray };
