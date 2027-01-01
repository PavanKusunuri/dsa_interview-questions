function checkRecord(s) {
  return s.indexOf('A') === s.lastIndexOf('A') && !s.includes('LLL');
}

module.exports = { checkRecord };
