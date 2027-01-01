function stringHash(s, k) {
  let result = '';
  for (let i = 0; i < s.length; i += k) {
    let total = 0;
    for (let j = i; j < i + k; j++) total += s.charCodeAt(j) - 97;
    result += String.fromCharCode(97 + (total % 26));
  }
  return result;
}

module.exports = { stringHash };
