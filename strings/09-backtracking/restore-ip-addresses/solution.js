function restoreIpAddresses(s) {
  const result = [];
  const parts = [];
  const backtrack = (start) => {
    if (parts.length === 4) {
      if (start === s.length) result.push(parts.join('.'));
      return;
    }
    for (let end = start + 1; end <= Math.min(start + 3, s.length); end++) {
      const segment = s.slice(start, end);
      if (Number(segment) > 255 || (segment.length > 1 && segment[0] === '0')) break;
      parts.push(segment);
      backtrack(end);
      parts.pop();
    }
  };
  backtrack(0);
  return result;
}

module.exports = { restoreIpAddresses };
