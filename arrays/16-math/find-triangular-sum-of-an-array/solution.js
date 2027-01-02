function triangularSum(nums) {
  const row = [...nums];
  for (let size = row.length - 1; size > 0; size--) {
    for (let i = 0; i < size; i++) row[i] = (row[i] + row[i + 1]) % 10;
  }
  return row[0];
}

module.exports = { triangularSum };
