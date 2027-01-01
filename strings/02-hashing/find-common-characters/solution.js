function commonChars(words) {
  let common = [...words[0]];
  for (const word of words.slice(1)) {
    const pool = [...word];
    common = common.filter((c) => {
      const i = pool.indexOf(c);
      if (i === -1) return false;
      pool.splice(i, 1);
      return true;
    });
  }
  return common;
}

module.exports = { commonChars };
