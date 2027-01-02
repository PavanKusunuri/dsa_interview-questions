function maskPII(s) {
  if (s.includes('@')) {
    const [name, domain] = s.toLowerCase().split('@');
    return `${name[0]}*****${name[name.length - 1]}@${domain}`;
  }
  const digits = s.replace(/\D/g, '');
  const local = `***-***-${digits.slice(-4)}`;
  const country = digits.length - 10;
  return country ? `+${'*'.repeat(country)}-${local}` : local;
}

module.exports = { maskPII };
