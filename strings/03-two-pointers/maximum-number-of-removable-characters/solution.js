function maximumRemovals(s, p, removable) {
  const stillSubsequence = (k) => {
    const gone = new Set(removable.slice(0, k));
    let j = 0;
    for (let i = 0; i < s.length && j < p.length; i++) {
      if (!gone.has(i) && s[i] === p[j]) j++;
    }
    return j === p.length;
  };
  let low = 0;
  let high = removable.length;
  while (low < high) {
    const mid = (low + high + 1) >> 1;
    if (stillSubsequence(mid)) low = mid;
    else high = mid - 1;
  }
  return low;
}

module.exports = { maximumRemovals };
