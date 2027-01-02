function nextGreatestLetter(letters, target) {
  let low = 0;
  let high = letters.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (letters[mid] <= target) low = mid + 1;
    else high = mid;
  }
  return letters[low % letters.length];
}

module.exports = { nextGreatestLetter };
