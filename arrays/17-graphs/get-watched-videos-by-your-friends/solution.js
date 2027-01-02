function watchedVideosByFriends(watchedVideos, friends, id, level) {
  const seen = new Set([id]);
  let frontier = [id];
  for (let step = 0; step < level; step++) {
    const following = [];
    for (const person of frontier) {
      for (const friend of friends[person]) {
        if (!seen.has(friend)) {
          seen.add(friend);
          following.push(friend);
        }
      }
    }
    frontier = following;
  }
  const count = new Map();
  for (const person of frontier) {
    for (const video of watchedVideos[person]) count.set(video, (count.get(video) ?? 0) + 1);
  }
  return [...count.keys()].sort((a, b) => count.get(a) - count.get(b) || (a < b ? -1 : 1));
}

module.exports = { watchedVideosByFriends };
