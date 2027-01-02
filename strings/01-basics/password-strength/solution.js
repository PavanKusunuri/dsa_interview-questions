function passwordStrength(password) {
  let total = 0;
  for (const c of new Set(password)) {
    if (c >= 'a' && c <= 'z') total += 1;
    else if (c >= 'A' && c <= 'Z') total += 2;
    else if (c >= '0' && c <= '9') total += 3;
    else total += 5;
  }
  return total;
}

module.exports = { passwordStrength };
