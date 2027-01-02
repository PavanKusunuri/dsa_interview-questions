function similarRgb(color) {
  let result = '#';
  for (const i of [1, 3, 5]) {
    const value = parseInt(color.slice(i, i + 2), 16);
    result += (Math.floor((value + 8) / 17) * 17).toString(16).padStart(2, '0');
  }
  return result;
}

module.exports = { similarRgb };
