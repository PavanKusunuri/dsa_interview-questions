function isRationalEqual(s, t) {
  const value = (x) => {
    const [integer, fraction = ''] = x.split('.');
    const [fixed, repeat = ''] = fraction.replace(')', '').split('(');
    const scale = 10n ** BigInt(fixed.length);
    const nines = repeat ? 10n ** BigInt(repeat.length) - 1n : 1n;
    const top = (BigInt(integer) * scale + BigInt(fixed || 0)) * nines + BigInt(repeat || 0);
    return [top, scale * nines];
  };
  const [a, b] = value(s);
  const [c, d] = value(t);
  return a * d === c * b;
}

module.exports = { isRationalEqual };
