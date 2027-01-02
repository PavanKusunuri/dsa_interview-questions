function decode(encoded, first) {
  const result = [first];
  for (const x of encoded) result.push(result[result.length - 1] ^ x);
  return result;
}

module.exports = { decode };
