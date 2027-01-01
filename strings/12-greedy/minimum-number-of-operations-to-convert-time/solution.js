function convertTime(current, correct) {
  const minutes = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  let remaining = minutes(correct) - minutes(current);
  let operations = 0;
  for (const step of [60, 15, 5, 1]) {
    operations += Math.floor(remaining / step);
    remaining %= step;
  }
  return operations;
}

module.exports = { convertTime };
