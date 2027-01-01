function ambiguousCoordinates(s) {
  const numbers = (digits) => {
    const result = [];
    for (let i = 1; i <= digits.length; i++) {
      const whole = digits.slice(0, i);
      const fraction = digits.slice(i);
      if ((whole.length > 1 && whole[0] === '0') || fraction.endsWith('0')) continue;
      result.push(fraction ? `${whole}.${fraction}` : whole);
    }
    return result;
  };
  const inner = s.slice(1, -1);
  const result = [];
  for (let i = 1; i < inner.length; i++) {
    for (const x of numbers(inner.slice(0, i))) {
      for (const y of numbers(inner.slice(i))) result.push(`(${x}, ${y})`);
    }
  }
  return result;
}

module.exports = { ambiguousCoordinates };
