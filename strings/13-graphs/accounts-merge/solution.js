function accountsMerge(accounts) {
  const parent = new Map();
  const owner = new Map();
  const find = (x) => {
    while (parent.get(x) !== x) {
      parent.set(x, parent.get(parent.get(x)));
      x = parent.get(x);
    }
    return x;
  };
  for (const [name, ...emails] of accounts) {
    for (const email of emails) {
      if (!parent.has(email)) parent.set(email, email);
      owner.set(email, name);
      parent.set(find(email), find(emails[0]));
    }
  }
  const groups = new Map();
  for (const email of parent.keys()) {
    const root = find(email);
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root).push(email);
  }
  return [...groups].map(([root, emails]) => [owner.get(root), ...emails.sort()]);
}

module.exports = { accountsMerge };
