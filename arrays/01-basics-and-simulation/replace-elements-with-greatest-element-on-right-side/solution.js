function replaceElements(arr) {
  let best = -1;
  for (let i = arr.length - 1; i >= 0; i--) [arr[i], best] = [best, Math.max(best, arr[i])];
  return arr;
}

module.exports = { replaceElements };
