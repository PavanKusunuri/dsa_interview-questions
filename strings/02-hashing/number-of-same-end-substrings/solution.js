function sameEndSubstringCount(s, queries) {
  const prefix = [new Array(26).fill(0)];
  for (const c of s) {
    const row = [...prefix[prefix.length - 1]];
    row[c.charCodeAt(0) - 97]++;
    prefix.push(row);
  }
  return queries.map(([l, r]) =>
    prefix[l].reduce((total, a, k) => {
      const count = prefix[r + 1][k] - a;
      return total + (count * (count + 1)) / 2;
    }, 0),
  );
}

module.exports = { sameEndSubstringCount };
