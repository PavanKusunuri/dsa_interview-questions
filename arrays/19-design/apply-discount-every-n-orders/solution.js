class Cashier {
  constructor(n, discount, products, prices) {
    this.n = n;
    this.discount = discount;
    this.price = new Map(products.map((p, i) => [p, prices[i]]));
    this.customers = 0;
  }

  getBill(product, amount) {
    this.customers++;
    const total = product.reduce((sum, p, i) => sum + this.price.get(p) * amount[i], 0);
    return this.customers % this.n === 0 ? (total * (100 - this.discount)) / 100 : total;
  }
}

module.exports = { Cashier };
