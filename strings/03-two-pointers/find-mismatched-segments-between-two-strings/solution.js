function findMismatchedSegments(s1, s2) {
  const result = [];
  let start = -1;
  for (let i = 0; i <= s1.length; i++) {
    const differs = i < s1.length && s1[i] !== s2[i];
    if (differs && start < 0) start = i;
    else if (!differs && start >= 0) {
      result.push([s1.slice(start, i), s2.slice(start, i)]);
      start = -1;
    }
  }
  return result;
}

module.exports = { findMismatchedSegments };
