function subdomainVisits(cpdomains) {
  const total = new Map();
  for (const entry of cpdomains) {
    const [count, domain] = entry.split(' ');
    const parts = domain.split('.');
    for (let i = 0; i < parts.length; i++) {
      const suffix = parts.slice(i).join('.');
      total.set(suffix, (total.get(suffix) ?? 0) + Number(count));
    }
  }
  return [...total].map(([d, n]) => `${n} ${d}`);
}

module.exports = { subdomainVisits };
