function findingUsersActiveMinutes(logs, k) {
  const minutes = new Map();
  for (const [user, time] of logs) {
    if (!minutes.has(user)) minutes.set(user, new Set());
    minutes.get(user).add(time);
  }
  const result = new Array(k).fill(0);
  for (const seen of minutes.values()) result[seen.size - 1]++;
  return result;
}

module.exports = { findingUsersActiveMinutes };
