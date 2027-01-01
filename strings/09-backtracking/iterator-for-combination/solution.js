class CombinationIterator {
  constructor(characters, combinationLength) {
    this.items = [];
    this.index = 0;
    const pick = (start, built) => {
      if (built.length === combinationLength) {
        this.items.push(built);
        return;
      }
      for (let i = start; i < characters.length; i++) pick(i + 1, built + characters[i]);
    };
    pick(0, '');
  }

  next() {
    return this.items[this.index++];
  }

  hasNext() {
    return this.index < this.items.length;
  }
}

module.exports = { CombinationIterator };
