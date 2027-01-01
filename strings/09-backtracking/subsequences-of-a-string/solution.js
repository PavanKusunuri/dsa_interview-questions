function subsequences(s) {
  let result = [''];
  for (const c of s) result = result.concat(result.map((prefix) => prefix + c));
  return result.slice(1);
}

module.exports = { subsequences };
