function arrangeWords(text) {
  const result = text.toLowerCase().split(' ').sort((a, b) => a.length - b.length).join(' ');
  return result[0].toUpperCase() + result.slice(1);
}

module.exports = { arrangeWords };
