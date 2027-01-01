function minSwaps(s) {
  let opens = 0;
  for (const c of s) {
    if (c === '[') opens++;
    else if (opens) opens--;
  }
  return Math.ceil(opens / 2);
}

module.exports = { minSwaps };
