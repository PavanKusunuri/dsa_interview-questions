function finalString(s) {
  let front = [];
  let back = [];
  for (const c of s) {
    if (c === 'i') [front, back] = [back, front];
    else back.push(c);
  }
  return front.reverse().join('') + back.join('');
}

module.exports = { finalString };
