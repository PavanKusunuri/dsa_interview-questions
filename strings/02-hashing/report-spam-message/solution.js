function reportSpam(message, bannedWords) {
  const banned = new Set(bannedWords);
  return message.filter((w) => banned.has(w)).length >= 2;
}

module.exports = { reportSpam };
