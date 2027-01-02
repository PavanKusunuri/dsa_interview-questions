function uniqueEmailGroups(emails) {
  return new Set(
    emails.map((email) => {
      const [local, domain] = email.toLowerCase().split('@');
      return `${local.split('+')[0].replace(/\./g, '')}@${domain}`;
    }),
  ).size;
}

module.exports = { uniqueEmailGroups };
