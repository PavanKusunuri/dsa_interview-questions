function parseQueryString(query) {
  const decode = (text) => decodeURIComponent(text.replace(/\+/g, ' '));
  const result = {};
  for (const pair of query.replace(/^\?/, '').split('&')) {
    if (!pair) continue;
    const at = pair.indexOf('=');
    const key = decode(at < 0 ? pair : pair.slice(0, at));
    const value = decode(at < 0 ? '' : pair.slice(at + 1));
    if (!Object.hasOwn(result, key)) result[key] = value;
    else result[key] = [].concat(result[key], value);
  }
  return result;
}

module.exports = { parseQueryString };
