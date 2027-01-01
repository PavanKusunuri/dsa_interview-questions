function digitCount(num) {
  return [...num].every((d, i) => num.split(String(i)).length - 1 === Number(d));
}

module.exports = { digitCount };
