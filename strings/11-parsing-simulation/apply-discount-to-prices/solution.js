function discountPrices(sentence, discount) {
  return sentence
    .split(' ')
    .map((w) => {
      if (!/^\$\d+$/.test(w)) return w;
      const cents = Number(w.slice(1)) * (100 - discount);
      return `$${Math.floor(cents / 100)}.${String(cents % 100).padStart(2, '0')}`;
    })
    .join(' ');
}

module.exports = { discountPrices };
