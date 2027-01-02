class MyHashSet {
  constructor() {
    this.buckets = Array.from({ length: 1009 }, () => []);
  }

  add(key) {
    if (!this.contains(key)) this.buckets[key % 1009].push(key);
  }

  remove(key) {
    const bucket = this.buckets[key % 1009];
    const i = bucket.indexOf(key);
    if (i >= 0) bucket.splice(i, 1);
  }

  contains(key) {
    return this.buckets[key % 1009].includes(key);
  }
}

module.exports = { MyHashSet };
