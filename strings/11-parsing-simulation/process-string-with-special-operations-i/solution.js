function processStrSmall(s) {
  let result = '';
  for (const c of s) {
    if (c === '*') result = result.slice(0, -1);
    else if (c === '#') result += result;
    else if (c === '%') result = [...result].reverse().join('');
    else result += c;
  }
  return result;
}

module.exports = { processStrSmall };
