function removeComments(source) {
  const result = [];
  let buffer = '';
  let inBlock = false;
  for (const line of source) {
    for (let i = 0; i < line.length; i++) {
      const pair = line.slice(i, i + 2);
      if (inBlock) {
        if (pair === '*/') {
          inBlock = false;
          i++;
        }
      } else if (pair === '/*') {
        inBlock = true;
        i++;
      } else if (pair === '//') break;
      else buffer += line[i];
    }
    if (!inBlock && buffer) {
      result.push(buffer);
      buffer = '';
    }
  }
  return result;
}

module.exports = { removeComments };
