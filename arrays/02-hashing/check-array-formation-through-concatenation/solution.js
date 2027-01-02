function canFormArray(arr, pieces) {
  const first = new Map(pieces.map((p) => [p[0], p]));
  const built = arr.flatMap((x) => first.get(x) ?? []);
  return built.length === arr.length && built.every((x, i) => x === arr[i]);
}

module.exports = { canFormArray };
