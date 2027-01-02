function duplicateZeros(arr) {
  const n = arr.length;
  let write = n + arr.filter((x) => x === 0).length;
  for (let read = n - 1; read >= 0; read--) {
    const value = arr[read];
    if (--write < n) arr[write] = value;
    if (value === 0 && --write < n) arr[write] = 0;
  }
}

module.exports = { duplicateZeros };
