class HitCounter {
  constructor() {
    this.hits = [];
    this.start = 0;
    this.total = 0;
  }

  hit(timestamp) {
    const last = this.hits[this.hits.length - 1];
    if (last && last[0] === timestamp) last[1]++;
    else this.hits.push([timestamp, 1]);
    this.total++;
  }

  getHits(timestamp) {
    while (this.start < this.hits.length && this.hits[this.start][0] <= timestamp - 300) {
      this.total -= this.hits[this.start++][1];
    }
    return this.total;
  }
}

module.exports = { HitCounter };
