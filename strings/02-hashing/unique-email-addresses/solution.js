function numUniqueEmails(emails) {
  const seen = new Set(
    emails.map((email) => {
      const [local, domain] = email.split('@');
      return local.split('+')[0].replace(/\./g, '') + '@' + domain;
    })
  );
  return seen.size;
}

module.exports = { numUniqueEmails };
