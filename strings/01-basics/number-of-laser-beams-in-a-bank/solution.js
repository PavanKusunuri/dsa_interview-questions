function numberOfBeams(bank) {
  let total = 0;
  let previous = 0;
  for (const row of bank) {
    const devices = row.split('1').length - 1;
    if (devices) {
      total += previous * devices;
      previous = devices;
    }
  }
  return total;
}

module.exports = { numberOfBeams };
