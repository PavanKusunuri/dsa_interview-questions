function truncate(s, limit) {
  return s.length <= limit ? s : s.slice(0, limit - 3) + '...';
}

module.exports = { truncate };
