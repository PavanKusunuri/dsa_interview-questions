function isBalancedDigits(num) {
  let difference = 0;
  for (let i = 0; i < num.length; i++) difference += i % 2 ? -Number(num[i]) : Number(num[i]);
  return difference === 0;
}

module.exports = { isBalancedDigits };
