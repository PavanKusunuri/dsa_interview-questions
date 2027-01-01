function nextClosestTime(time) {
  const allowed = new Set(time);
  let minutes = Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
  const pad = (n) => String(n).padStart(2, '0');
  while (true) {
    minutes = (minutes + 1) % 1440;
    const candidate = `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
    if ([...candidate].every((c) => allowed.has(c))) return candidate;
  }
}

module.exports = { nextClosestTime };
