function diStringMatch(s) {
  let low = 0;
  let high = s.length;
  const result = [...s].map((c) => (c === 'I' ? low++ : high--));
  result.push(low);
  return result;
}

module.exports = { diStringMatch };
