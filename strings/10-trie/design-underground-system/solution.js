class UndergroundSystem {
  constructor() {
    this.active = new Map();
    this.routes = new Map();
  }

  checkIn(rider, station, time) {
    this.active.set(rider, [station, time]);
  }

  checkOut(rider, station, time) {
    const [start, begun] = this.active.get(rider);
    this.active.delete(rider);
    const route = `${start}>${station}`;
    const [total, count] = this.routes.get(route) ?? [0, 0];
    this.routes.set(route, [total + time - begun, count + 1]);
  }

  getAverageTime(start, end) {
    const [total, count] = this.routes.get(`${start}>${end}`);
    return total / count;
  }
}

module.exports = { UndergroundSystem };
