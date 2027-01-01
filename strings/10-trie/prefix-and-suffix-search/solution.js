class WordFilter {
  constructor(words) {
    this.index = new Map();
    words.forEach((word, i) => {
      for (let p = 0; p <= word.length; p++) {
        for (let s = 0; s <= word.length; s++) {
          this.index.set(`${word.slice(0, p)}#${word.slice(s)}`, i);
        }
      }
    });
  }

  f(prefix, suffix) {
    return this.index.get(`${prefix}#${suffix}`) ?? -1;
  }
}

module.exports = { WordFilter };
