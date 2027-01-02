function killProcess(pid, ppid, kill) {
  const children = new Map();
  ppid.forEach((parent, i) => {
    if (!children.has(parent)) children.set(parent, []);
    children.get(parent).push(pid[i]);
  });
  const killed = [kill];
  for (const process of killed) killed.push(...(children.get(process) ?? []));
  return killed;
}

module.exports = { killProcess };
