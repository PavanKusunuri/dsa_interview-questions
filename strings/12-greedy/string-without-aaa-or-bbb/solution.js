function strWithout3a3b(a, b) {
  let result = '';
  while (a || b) {
    let useA;
    if (result.endsWith('aa') || result.endsWith('bb')) useA = result.endsWith('b');
    else useA = a >= b;
    if (useA) a--;
    else b--;
    result += useA ? 'a' : 'b';
  }
  return result;
}

module.exports = { strWithout3a3b };
