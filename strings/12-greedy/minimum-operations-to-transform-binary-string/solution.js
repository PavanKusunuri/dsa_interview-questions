function minOperations(s1, s2) {
  const n = s1.length;
  let pairs = 0;
  let covered = -1;
  let difference = 0;
  for (let i = 0; i < n; i++) {
    difference += Number(s2[i]) - Number(s1[i]);
    if (s1[i] === '1' && s2[i] === '0' && i > covered) {
      if (n === 1) return -1;
      pairs++;
      covered = i + 1;
    }
  }
  return difference + 3 * pairs;
}

module.exports = { minOperations };
