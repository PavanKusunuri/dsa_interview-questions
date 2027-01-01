function minimumDeletions(s) {
  let bs = 0;
  let deletions = 0;
  for (const c of s) {
    if (c === 'b') bs++;
    else deletions = Math.min(deletions + 1, bs);
  }
  return deletions;
}

module.exports = { minimumDeletions };
