function transformStr(s, strs) {
  const total = s.split('1').length - 1;
  return strs.map((pattern) => {
    const marks = pattern.split('?').length - 1;
    const need = total - (pattern.split('1').length - 1);
    if (need < 0 || need > marks) return false;
    let skip = marks - need;
    let balance = 0;
    for (let i = 0; i < s.length; i++) {
      let c = pattern[i];
      if (c === '?') c = skip-- > 0 ? '0' : '1';
      balance += (s[i] === '1' ? 1 : 0) - (c === '1' ? 1 : 0);
      if (balance < 0) return false;
    }
    return true;
  });
}

module.exports = { transformStr };
