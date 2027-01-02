function maxSatisfied(customers, grumpy, minutes) {
  let happy = 0;
  let gain = 0;
  let best = 0;
  customers.forEach((c, i) => {
    if (!grumpy[i]) happy += c;
    gain += c * grumpy[i];
    if (i >= minutes) gain -= customers[i - minutes] * grumpy[i - minutes];
    best = Math.max(best, gain);
  });
  return happy + best;
}

module.exports = { maxSatisfied };
