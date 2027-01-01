function removeOccurrences(s, part) {
  let result = '';
  for (const c of s) {
    result += c;
    if (result.endsWith(part)) result = result.slice(0, -part.length);
  }
  return result;
}

module.exports = { removeOccurrences };
