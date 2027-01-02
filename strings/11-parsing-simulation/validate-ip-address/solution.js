function validIPAddress(query) {
  const v4 = query.split('.');
  if (v4.length === 4 && v4.every((p) => /^(0|[1-9]\d{0,2})$/.test(p) && Number(p) <= 255)) {
    return 'IPv4';
  }
  const v6 = query.split(':');
  if (v6.length === 8 && v6.every((p) => /^[0-9a-f]{1,4}$/i.test(p))) return 'IPv6';
  return 'Neither';
}

module.exports = { validIPAddress };
