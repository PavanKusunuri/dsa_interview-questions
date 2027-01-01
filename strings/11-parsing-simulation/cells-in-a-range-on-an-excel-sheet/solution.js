function cellsInRange(s) {
  const result = [];
  for (let c = s.charCodeAt(0); c <= s.charCodeAt(3); c++) {
    for (let r = Number(s[1]); r <= Number(s[4]); r++) result.push(String.fromCharCode(c) + r);
  }
  return result;
}

module.exports = { cellsInRange };
