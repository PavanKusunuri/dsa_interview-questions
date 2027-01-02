function arraysIntersection(arr1, arr2, arr3) {
  const second = new Set(arr2);
  const third = new Set(arr3);
  return arr1.filter((x) => second.has(x) && third.has(x));
}

module.exports = { arraysIntersection };
