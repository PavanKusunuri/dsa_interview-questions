class Logger {
  constructor() {
    this.nextAllowed = new Map();
  }

  shouldPrintMessage(timestamp, message) {
    if (timestamp < (this.nextAllowed.get(message) ?? 0)) return false;
    this.nextAllowed.set(message, timestamp + 10);
    return true;
  }
}

module.exports = { Logger };
