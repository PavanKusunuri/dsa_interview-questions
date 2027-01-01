function canChange(start, target) {
  const n = start.length;
  let i = 0;
  let j = 0;
  while (true) {
    while (start[i] === '_') i++;
    while (target[j] === '_') j++;
    if (i === n || j === n) return i === n && j === n;
    if (start[i] !== target[j] || (start[i] === 'L' && i < j) || (start[i] === 'R' && i > j)) {
      return false;
    }
    i++;
    j++;
  }
}

module.exports = { canChange };
