function isValidSerialization(preorder) {
  let slots = 1;
  for (const token of preorder.split(',')) {
    if (slots === 0) return false;
    slots += token === '#' ? -1 : 1;
  }
  return slots === 0;
}

module.exports = { isValidSerialization };
