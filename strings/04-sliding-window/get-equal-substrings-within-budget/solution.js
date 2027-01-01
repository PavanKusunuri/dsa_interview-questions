function equalSubstring(s, t, maxCost) {
  const diff = (i) => Math.abs(s.charCodeAt(i) - t.charCodeAt(i));
  let left = 0;
  let cost = 0;
  for (let right = 0; right < s.length; right++) {
    cost += diff(right);
    if (cost > maxCost) cost -= diff(left++);
  }
  return s.length - left;
}

module.exports = { equalSubstring };
