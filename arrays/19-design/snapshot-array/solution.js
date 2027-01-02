class SnapshotArray {
  constructor(length) {
    this.history = Array.from({ length }, () => [[0, 0]]);
    this.snaps = 0;
  }

  set(index, val) {
    const changes = this.history[index];
    if (changes[changes.length - 1][0] === this.snaps) changes[changes.length - 1][1] = val;
    else changes.push([this.snaps, val]);
  }

  snap() {
    return this.snaps++;
  }

  get(index, snap_id) {
    const changes = this.history[index];
    let low = 0;
    let high = changes.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (changes[mid][0] <= snap_id) low = mid + 1;
      else high = mid;
    }
    return changes[low - 1][1];
  }
}

module.exports = { SnapshotArray };
