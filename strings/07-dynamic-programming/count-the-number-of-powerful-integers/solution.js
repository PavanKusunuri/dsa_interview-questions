function numberOfPowerfulInt(start, finish, limit, s) {
  const upto = (x) => {
    const text = String(x);
    const free = text.length - s.length;
    if (free < 0) return 0;
    let total = 0;
    for (let i = 0; i < free; i++) {
      const d = Number(text[i]);
      total += Math.min(d, limit + 1) * (limit + 1) ** (free - 1 - i);
      if (d > limit) return total;
    }
    return total + (text.slice(free) >= s ? 1 : 0);
  };
  return upto(finish) - upto(start - 1);
}

module.exports = { numberOfPowerfulInt };
