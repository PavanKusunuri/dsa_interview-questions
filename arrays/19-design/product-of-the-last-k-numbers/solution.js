class ProductOfNumbers {
  constructor() {
    this.prefix = [1];
  }

  add(num) {
    if (num) this.prefix.push(this.prefix[this.prefix.length - 1] * num);
    else this.prefix = [1];
  }

  getProduct(k) {
    const n = this.prefix.length;
    return k >= n ? 0 : this.prefix[n - 1] / this.prefix[n - 1 - k];
  }
}

module.exports = { ProductOfNumbers };
