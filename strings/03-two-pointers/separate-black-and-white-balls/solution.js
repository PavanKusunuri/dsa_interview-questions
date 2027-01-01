function minimumStepsToGroup(s) {
  let ones = 0;
  let steps = 0;
  for (const c of s) {
    if (c === '1') ones++;
    else steps += ones;
  }
  return steps;
}

module.exports = { minimumStepsToGroup };
