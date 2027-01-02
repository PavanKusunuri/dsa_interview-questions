const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const PREFIX = 'http://tinyurl.com/';

class Codec {
  constructor() {
    this.codeOf = new Map();
    this.urlOf = new Map();
  }

  encode(longUrl) {
    if (!this.codeOf.has(longUrl)) {
      let number = this.urlOf.size + 1;
      let code = '';
      while (number) {
        code = ALPHABET[number % 62] + code;
        number = Math.floor(number / 62);
      }
      this.codeOf.set(longUrl, code);
      this.urlOf.set(code, longUrl);
    }
    return PREFIX + this.codeOf.get(longUrl);
  }

  decode(shortUrl) {
    return this.urlOf.get(shortUrl.slice(PREFIX.length));
  }
}

// LeetCode's JavaScript shape is a pair of functions
const codec = new Codec();
const encode = (longUrl) => codec.encode(longUrl);
const decode = (shortUrl) => codec.decode(shortUrl);

module.exports = { Codec, encode, decode };
