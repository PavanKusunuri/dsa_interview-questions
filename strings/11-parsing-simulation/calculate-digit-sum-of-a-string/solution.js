function digitSum(s, k) {
  while (s.length > k) {
    let next = '';
    for (let i = 0; i < s.length; i += k) {
      next += [...s.slice(i, i + k)].reduce((a, d) => a + Number(d), 0);
    }
    s = next;
  }
  return s;
}

module.exports = { digitSum };
