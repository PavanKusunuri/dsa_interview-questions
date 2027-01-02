function strongPasswordCheckerII(password) {
  return (
    password.length >= 8 &&
    [/[a-z]/, /[A-Z]/, /\d/, /[!@#$%^&*()\-+]/].every((rule) => rule.test(password)) &&
    !/(.)\1/.test(password)
  );
}

module.exports = { strongPasswordCheckerII };
