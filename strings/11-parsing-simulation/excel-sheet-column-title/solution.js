function convertToTitle(columnNumber) {
  let result = '';
  while (columnNumber) {
    columnNumber--;
    result = String.fromCharCode(65 + (columnNumber % 26)) + result;
    columnNumber = Math.floor(columnNumber / 26);
  }
  return result;
}

module.exports = { convertToTitle };
