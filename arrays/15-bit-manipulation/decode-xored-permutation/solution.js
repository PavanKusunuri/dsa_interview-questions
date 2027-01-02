function decode(encoded) {
  let first = 0;
  for (let i = 1; i <= encoded.length + 1; i++) first ^= i;
  for (let i = 1; i < encoded.length; i += 2) first ^= encoded[i];
  const result = [first];
  for (const x of encoded) result.push(result[result.length - 1] ^ x);
  return result;
}

module.exports = { decode };
