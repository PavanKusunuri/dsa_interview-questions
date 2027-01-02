function ipToCidr(ip, n) {
  let x = ip.split('.').reduce((t, part) => t * 256 + Number(part), 0);
  const result = [];
  while (n) {
    let size = 1;
    let bits = 0;
    while (size * 2 <= n && x % (size * 2) === 0) {
      size *= 2;
      bits++;
    }
    const address = [24, 16, 8, 0].map((shift) => Math.floor(x / 2 ** shift) % 256).join('.');
    result.push(`${address}/${32 - bits}`);
    x += size;
    n -= size;
  }
  return result;
}

module.exports = { ipToCidr };
