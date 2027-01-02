function findArray(pref) {
  return pref.map((x, i) => (i ? x ^ pref[i - 1] : x));
}

module.exports = { findArray };
