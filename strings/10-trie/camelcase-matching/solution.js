function camelMatch(queries, pattern) {
  return queries.map((query) => {
    let i = 0;
    for (const c of query) {
      if (c === pattern[i]) i++;
      else if (c >= 'A' && c <= 'Z') return false;
    }
    return i === pattern.length;
  });
}

module.exports = { camelMatch };
