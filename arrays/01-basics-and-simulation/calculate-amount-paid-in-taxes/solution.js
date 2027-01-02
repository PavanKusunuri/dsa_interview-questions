function calculateTax(brackets, income) {
  let tax = 0;
  let previous = 0;
  for (const [upper, percent] of brackets) {
    if (income > previous) tax += (Math.min(income, upper) - previous) * percent;
    previous = upper;
  }
  return tax / 100;
}

module.exports = { calculateTax };
