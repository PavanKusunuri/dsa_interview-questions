function robotWithString(s) {
  const remaining = new Array(26).fill(0);
  for (const c of s) remaining[c.charCodeAt(0) - 97]++;
  const stack = [];
  let result = '';
  let smallest = 0;
  for (const c of s) {
    stack.push(c);
    remaining[c.charCodeAt(0) - 97]--;
    while (smallest < 25 && !remaining[smallest]) smallest++;
    const limit = String.fromCharCode(97 + smallest);
    const done = !remaining.some(Boolean);
    while (stack.length && (done || stack[stack.length - 1] <= limit)) result += stack.pop();
  }
  return result;
}

module.exports = { robotWithString };
