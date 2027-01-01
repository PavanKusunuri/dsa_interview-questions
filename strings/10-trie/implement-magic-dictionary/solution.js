class MagicDictionary {
  constructor() {
    this.words = [];
  }

  buildDict(dictionary) {
    this.words = dictionary;
  }

  search(searchWord) {
    return this.words.some(
      (word) =>
        word.length === searchWord.length &&
        [...word].filter((c, i) => c !== searchWord[i]).length === 1
    );
  }
}

module.exports = { MagicDictionary };
