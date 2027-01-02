function validUtf8(data) {
  let pending = 0;
  for (const value of data) {
    const byte = value & 0xff;
    if (pending) {
      if (byte >> 6 !== 0b10) return false;
      pending--;
    } else if (byte >> 5 === 0b110) pending = 1;
    else if (byte >> 4 === 0b1110) pending = 2;
    else if (byte >> 3 === 0b11110) pending = 3;
    else if (byte >> 7) return false;
  }
  return pending === 0;
}

module.exports = { validUtf8 };
