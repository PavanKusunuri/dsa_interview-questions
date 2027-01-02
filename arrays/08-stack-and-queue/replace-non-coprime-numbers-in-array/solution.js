const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function replaceNonCoprimes(nums) {
  const stack = [];
  for (let x of nums) {
    while (stack.length && gcd(stack[stack.length - 1], x) > 1) {
      const top = stack.pop();
      x = (top / gcd(top, x)) * x;
    }
    stack.push(x);
  }
  return stack;
}

module.exports = { replaceNonCoprimes };
