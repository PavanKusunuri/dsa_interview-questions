class MovieRentingSystem {
  constructor(n, entries) {
    this.price = new Map();
    this.free = new Map();
    this.rented = [];
    for (const [shop, movie, price] of entries) {
      this.price.set(`${shop},${movie}`, price);
      if (!this.free.has(movie)) this.free.set(movie, []);
      this.free.get(movie).push([price, shop]);
    }
    for (const copies of this.free.values()) copies.sort(MovieRentingSystem.order);
  }

  static order(a, b) {
    return a[0] - b[0] || a[1] - b[1] || (a[2] ?? 0) - (b[2] ?? 0);
  }

  position(list, item) {
    let low = 0;
    let high = list.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (MovieRentingSystem.order(list[mid], item) < 0) low = mid + 1;
      else high = mid;
    }
    return low;
  }

  search(movie) {
    return (this.free.get(movie) ?? []).slice(0, 5).map(([, shop]) => shop);
  }

  rent(shop, movie) {
    const price = this.price.get(`${shop},${movie}`);
    const copies = this.free.get(movie);
    copies.splice(this.position(copies, [price, shop]), 1);
    const item = [price, shop, movie];
    this.rented.splice(this.position(this.rented, item), 0, item);
  }

  drop(shop, movie) {
    const price = this.price.get(`${shop},${movie}`);
    this.rented.splice(this.position(this.rented, [price, shop, movie]), 1);
    const copies = this.free.get(movie);
    copies.splice(this.position(copies, [price, shop]), 0, [price, shop]);
  }

  report() {
    return this.rented.slice(0, 5).map(([, shop, movie]) => [shop, movie]);
  }
}

module.exports = { MovieRentingSystem };
