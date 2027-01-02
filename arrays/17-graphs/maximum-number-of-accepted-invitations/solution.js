function maximumInvitations(grid) {
  const partner = new Map();
  const augment = (boy, visited) => {
    for (let girl = 0; girl < grid[boy].length; girl++) {
      if (!grid[boy][girl] || visited.has(girl)) continue;
      visited.add(girl);
      if (!partner.has(girl) || augment(partner.get(girl), visited)) {
        partner.set(girl, boy);
        return true;
      }
    }
    return false;
  };
  return grid.filter((_, boy) => augment(boy, new Set())).length;
}

module.exports = { maximumInvitations };
