function isValidCode(code) {
  const stack = [];
  let i = 0;
  const matchAt = (pattern) => {
    pattern.lastIndex = i;
    return pattern.exec(code);
  };
  while (i < code.length) {
    if (i > 0 && !stack.length) return false;
    if (code.startsWith('<![CDATA[', i)) {
      const end = code.indexOf(']]>', i + 9);
      if (end < 0 || !stack.length) return false;
      i = end + 3;
    } else if (code.startsWith('</', i)) {
      const match = matchAt(/<\/([A-Z]{1,9})>/y);
      if (!match || stack.pop() !== match[1]) return false;
      i += match[0].length;
    } else if (code[i] === '<') {
      const match = matchAt(/<([A-Z]{1,9})>/y);
      if (!match) return false;
      stack.push(match[1]);
      i += match[0].length;
    } else {
      if (!stack.length) return false;
      i++;
    }
  }
  return code.length > 0 && !stack.length;
}

module.exports = { isValidCode };
