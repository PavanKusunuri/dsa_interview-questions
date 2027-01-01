function repeat(s, count) {
  let result = '';
  let block = s;
  while (count > 0) {
    if (count & 1) result += block;
    block += block;
    count >>= 1;
  }
  return result;
}

module.exports = { repeat };
