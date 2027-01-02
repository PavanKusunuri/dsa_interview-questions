class MyHashMap {
  constructor() {
    this.buckets = Array.from({ length: 1009 }, () => []);
  }

  find(key) {
    const bucket = this.buckets[key % 1009];
    return [bucket, bucket.findIndex(([k]) => k === key)];
  }

  put(key, value) {
    const [bucket, i] = this.find(key);
    if (i < 0) bucket.push([key, value]);
    else bucket[i][1] = value;
  }

  get(key) {
    const [bucket, i] = this.find(key);
    return i < 0 ? -1 : bucket[i][1];
  }

  remove(key) {
    const [bucket, i] = this.find(key);
    if (i >= 0) bucket.splice(i, 1);
  }
}

module.exports = { MyHashMap };
