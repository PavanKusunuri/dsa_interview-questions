function convertDateToBinary(date) {
  return date.split('-').map((part) => Number(part).toString(2)).join('-');
}

module.exports = { convertDateToBinary };
