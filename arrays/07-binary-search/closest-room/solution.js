// first index whose value is >= x
const lowerBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] < x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function closestRoom(rooms, queries) {
  const bySize = [...rooms].sort((a, b) => b[1] - a[1]);
  const ids = [];
  const result = new Array(queries.length).fill(-1);
  const order = queries.map((_, q) => q).sort((a, b) => queries[b][1] - queries[a][1]);
  let i = 0;
  for (const q of order) {
    const [preferred, size] = queries[q];
    while (i < bySize.length && bySize[i][1] >= size) {
      ids.splice(lowerBound(ids, bySize[i][0]), 0, bySize[i][0]);
      i++;
    }
    const at = lowerBound(ids, preferred);
    for (const id of [ids[at - 1], ids[at]]) {
      if (id !== undefined && (result[q] < 0 || Math.abs(id - preferred) < Math.abs(result[q] - preferred))) {
        result[q] = id;
      }
    }
  }
  return result;
}

module.exports = { closestRoom };
