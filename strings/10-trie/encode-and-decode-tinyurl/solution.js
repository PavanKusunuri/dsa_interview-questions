const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const PREFIX = 'http://tinyurl.com/';

class TinyUrl {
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

module.exports = { TinyUrl };
