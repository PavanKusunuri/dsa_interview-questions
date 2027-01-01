function expand(s) {
  let result = [''];
  for (const [, braced, single] of s.matchAll(/\{([^}]*)\}|(\w)/g)) {
    const options = braced ? braced.split(',') : [single];
    result = result.flatMap((prefix) => options.map((c) => prefix + c));
  }
  return result.sort();
}

module.exports = { expand };
