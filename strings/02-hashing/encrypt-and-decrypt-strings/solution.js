class Encrypter {
  constructor(keys, values, dictionary) {
    this.table = new Map(keys.map((k, i) => [k, values[i]]));
    this.counts = new Map();
    for (const word of dictionary) {
      const code = this.encrypt(word);
      this.counts.set(code, (this.counts.get(code) ?? 0) + 1);
    }
  }

  encrypt(word1) {
    const letters = [...word1];
    if (!letters.every((c) => this.table.has(c))) return '';
    return letters.map((c) => this.table.get(c)).join('');
  }

  decrypt(word2) {
    return word2 ? this.counts.get(word2) ?? 0 : 0;
  }
}

module.exports = { Encrypter };
