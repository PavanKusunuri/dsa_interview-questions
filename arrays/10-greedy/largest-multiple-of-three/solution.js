function largestMultipleOfThree(digits) {
  const s = [...digits].sort((a, b) => b - a);
  const remainder = s.reduce((a, b) => a + b, 0) % 3;
  const drop = (r, howMany) => {
    const indices = [];
    for (let i = s.length - 1; i >= 0 && indices.length < howMany; i--) if (s[i] % 3 === r) indices.push(i);
    if (indices.length < howMany) return false;
    for (const i of indices) s.splice(i, 1);
    return true;
  };
  if (remainder && !drop(remainder, 1)) drop(3 - remainder, 2);
  return s.length && s[0] === 0 ? '0' : s.join('');
}

module.exports = { largestMultipleOfThree };
