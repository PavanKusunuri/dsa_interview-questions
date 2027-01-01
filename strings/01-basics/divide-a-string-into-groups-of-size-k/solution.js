function divideString(s, k, fill) {
  const result = [];
  for (let i = 0; i < s.length; i += k) result.push(s.slice(i, i + k).padEnd(k, fill));
  return result;
}

module.exports = { divideString };
