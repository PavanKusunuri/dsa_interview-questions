function findMinimumOperations(s1, s2, s3) {
  let common = 0;
  while (common < s1.length && s1[common] === s2[common] && s1[common] === s3[common]) common++;
  return common ? s1.length + s2.length + s3.length - 3 * common : -1;
}

module.exports = { findMinimumOperations };
