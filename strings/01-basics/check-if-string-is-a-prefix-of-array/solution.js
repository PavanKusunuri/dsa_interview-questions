function isPrefixString(s, words) {
  let built = '';
  for (const word of words) {
    built += word;
    if (built.length >= s.length) break;
  }
  return built === s;
}

module.exports = { isPrefixString };
