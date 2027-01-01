function takeCharacters(s, k) {
  const outside = { a: 0, b: 0, c: 0 };
  for (const c of s) outside[c]++;
  if (Object.values(outside).some((n) => n < k)) return -1;
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    outside[c]--;
    while (outside[c] < k) outside[s[left++]]++;
    best = Math.max(best, right - left + 1);
  }
  return s.length - best;
}

module.exports = { takeCharacters };
