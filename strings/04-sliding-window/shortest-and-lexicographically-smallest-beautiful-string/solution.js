function shortestBeautifulSubstring(s, k) {
  const ones = [];
  for (let i = 0; i < s.length; i++) if (s[i] === '1') ones.push(i);
  let best = '';
  for (let i = 0; i + k <= ones.length; i++) {
    const part = s.slice(ones[i], ones[i + k - 1] + 1);
    if (!best || part.length < best.length || (part.length === best.length && part < best)) best = part;
  }
  return best;
}

module.exports = { shortestBeautifulSubstring };
