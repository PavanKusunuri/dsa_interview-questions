class Router {
  constructor(memoryLimit) {
    this.limit = memoryLimit;
    this.queue = [];
    this.front = 0;
    this.seen = new Set();
    this.times = new Map();
    this.head = new Map();
  }

  addPacket(source, destination, timestamp) {
    const key = `${source},${destination},${timestamp}`;
    if (this.seen.has(key)) return false;
    if (this.queue.length - this.front === this.limit) this.forwardPacket();
    this.queue.push([source, destination, timestamp]);
    this.seen.add(key);
    if (!this.times.has(destination)) this.times.set(destination, []);
    this.times.get(destination).push(timestamp);
    return true;
  }

  forwardPacket() {
    if (this.front === this.queue.length) return [];
    const packet = this.queue[this.front++];
    this.seen.delete(packet.join(','));
    this.head.set(packet[1], (this.head.get(packet[1]) ?? 0) + 1);
    return packet;
  }

  getCount(destination, startTime, endTime) {
    const times = this.times.get(destination) ?? [];
    const head = this.head.get(destination) ?? 0;
    const firstAtLeast = (value) => {
      let low = head;
      let high = times.length;
      while (low < high) {
        const mid = (low + high) >> 1;
        if (times[mid] < value) low = mid + 1;
        else high = mid;
      }
      return low;
    };
    return firstAtLeast(endTime + 1) - firstAtLeast(startTime);
  }
}

module.exports = { Router };
