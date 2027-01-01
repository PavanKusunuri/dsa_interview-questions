function decodeString(s) {
  const stack = [];
  let current = '';
  let number = 0;
  for (const c of s) {
    if (c >= '0' && c <= '9') number = number * 10 + Number(c);
    else if (c === '[') {
      stack.push([current, number]);
      current = '';
      number = 0;
    } else if (c === ']') {
      const [previous, times] = stack.pop();
      current = previous + current.repeat(times);
    } else current += c;
  }
  return current;
}

module.exports = { decodeString };
