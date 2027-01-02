function numTeams(rating) {
  const n = rating.length;
  let total = 0;
  for (let j = 0; j < n; j++) {
    let leftLess = 0;
    let rightLess = 0;
    for (let i = 0; i < n; i++) {
      if (rating[i] < rating[j]) {
        if (i < j) leftLess++;
        else rightLess++;
      }
    }
    total += leftLess * (n - j - 1 - rightLess) + (j - leftLess) * rightLess;
  }
  return total;
}

module.exports = { numTeams };
