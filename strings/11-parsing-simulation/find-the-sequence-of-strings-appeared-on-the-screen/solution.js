function stringSequence(target) {
  const result = [];
  let typed = '';
  for (const c of target) {
    for (let code = 97; code <= c.charCodeAt(0); code++) result.push(typed + String.fromCharCode(code));
    typed += c;
  }
  return result;
}

module.exports = { stringSequence };
