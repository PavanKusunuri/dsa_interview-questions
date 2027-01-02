class Solution {
  constructor(nums) {
    this.original = [...nums];
  }

  reset() {
    return [...this.original];
  }

  shuffle() {
    const out = [...this.original];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }
}

module.exports = { Solution };
