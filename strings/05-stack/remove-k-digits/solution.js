function removeKdigits(num, k) {
  const stack = [];
  for (const digit of num) {
    while (k && stack.length && stack[stack.length - 1] > digit) {
      stack.pop();
      k--;
    }
    stack.push(digit);
  }
  return stack.slice(0, stack.length - k).join('').replace(/^0+/, '') || '0';
}

module.exports = { removeKdigits };
