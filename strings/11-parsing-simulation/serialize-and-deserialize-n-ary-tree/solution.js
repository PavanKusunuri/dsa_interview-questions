function serialize(root) {
  const out = [];
  const write = ([value, children]) => {
    out.push(value, children.length);
    for (const child of children) write(child);
  };
  if (root) write(root);
  return out.join(' ');
}

function deserialize(data) {
  if (!data) return null;
  const tokens = data.split(' ').map(Number);
  let at = 0;
  const read = () => {
    const value = tokens[at++];
    const count = tokens[at++];
    return [value, Array.from({ length: count }, read)];
  };
  return read();
}

function roundTrip(root) {
  return deserialize(serialize(root));
}

module.exports = { roundTrip };
