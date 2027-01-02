class ValidWordAbbr {
  constructor(dictionary) {
    this.words = new Map();
    for (const word of dictionary) {
      const key = this.key(word);
      if (!this.words.has(key)) this.words.set(key, new Set());
      this.words.get(key).add(word);
    }
  }

  key(word) {
    return word.length < 3 ? word : `${word[0]}${word.length - 2}${word[word.length - 1]}`;
  }

  isUnique(word) {
    return [...(this.words.get(this.key(word)) ?? [])].every((w) => w === word);
  }
}

module.exports = { ValidWordAbbr };
