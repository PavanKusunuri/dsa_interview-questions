function minDeletion(nums) {
  let removed = 0;
  let first = null;
  for (const x of nums) {
    if (first === null) first = x;
    else if (x !== first) first = null;
    else removed++;
  }
  return removed + (first === null ? 0 : 1);
}

module.exports = { minDeletion };
