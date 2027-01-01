function encode(s) {
  let result = '';
  for (let i = 0, j = 0; i < s.length; i = j) {
    while (j < s.length && s[j] === s[i]) j++;
    result += `${j - i}${s[i]}`;
  }
  return result;
}

function decode(s) {
  return s.replace(/(\d+)(\D)/g, (_, count, char) => char.repeat(Number(count)));
}

module.exports = { encode, decode };
