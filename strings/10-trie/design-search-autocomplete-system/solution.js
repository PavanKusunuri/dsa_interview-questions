class AutocompleteSystem {
  constructor(sentences, times) {
    this.count = new Map(sentences.map((s, i) => [s, times[i]]));
    this.typed = '';
    this.candidates = [...this.count.keys()];
  }

  input(c) {
    if (c === '#') {
      this.count.set(this.typed, (this.count.get(this.typed) ?? 0) + 1);
      this.typed = '';
      this.candidates = [...this.count.keys()];
      return [];
    }
    this.typed += c;
    this.candidates = this.candidates.filter((s) => s.startsWith(this.typed));
    return [...this.candidates]
      .sort((a, b) => this.count.get(b) - this.count.get(a) || (a < b ? -1 : 1))
      .slice(0, 3);
  }
}

module.exports = { AutocompleteSystem };
