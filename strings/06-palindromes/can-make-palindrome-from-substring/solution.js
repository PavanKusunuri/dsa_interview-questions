function canMakePaliQueries(s, queries) {
  const prefix = [0];
  for (const c of s) prefix.push(prefix[prefix.length - 1] ^ (1 << (c.charCodeAt(0) - 97)));
  return queries.map(([l, r, k]) => {
    let mask = prefix[r + 1] ^ prefix[l];
    let odd = 0;
    for (; mask; mask &= mask - 1) odd++;
    return Math.floor(odd / 2) <= k;
  });
}

module.exports = { canMakePaliQueries };
