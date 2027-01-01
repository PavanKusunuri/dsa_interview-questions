function reorderLogFiles(logs) {
  const split = (log) => {
    const space = log.indexOf(' ');
    return [log.slice(0, space), log.slice(space + 1)];
  };
  const isDigitLog = (log) => /^\d/.test(split(log)[1]);
  const compare = (x, y) => (x < y ? -1 : x > y ? 1 : 0);
  const letters = logs.filter((log) => !isDigitLog(log));
  letters.sort((x, y) => {
    const [idX, textX] = split(x);
    const [idY, textY] = split(y);
    return compare(textX, textY) || compare(idX, idY);
  });
  return [...letters, ...logs.filter(isDigitLog)];
}

module.exports = { reorderLogFiles };
