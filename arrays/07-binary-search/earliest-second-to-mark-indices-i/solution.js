function earliestSecondToMarkIndices(nums, changeIndices) {
  const possible = (t) => {
    const last = new Map();
    for (let s = 0; s < t; s++) last.set(changeIndices[s], s);
    if (last.size < nums.length) return false;
    let spare = 0;
    for (let s = 0; s < t; s++) {
      const index = changeIndices[s];
      if (last.get(index) !== s) spare++;
      else {
        spare -= nums[index - 1];
        if (spare < 0) return false;
      }
    }
    return true;
  };
  let low = 1;
  let high = changeIndices.length + 1;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (possible(mid)) high = mid;
    else low = mid + 1;
  }
  return low <= changeIndices.length ? low : -1;
}

module.exports = { earliestSecondToMarkIndices };
