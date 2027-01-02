class Allocator {
  constructor(n) {
    this.memory = new Array(n).fill(0);
  }

  allocate(size, mID) {
    let run = 0;
    for (let i = 0; i < this.memory.length; i++) {
      run = this.memory[i] ? 0 : run + 1;
      if (run === size) {
        this.memory.fill(mID, i - size + 1, i + 1);
        return i - size + 1;
      }
    }
    return -1;
  }

  freeMemory(mID) {
    let freed = 0;
    this.memory.forEach((owner, i) => {
      if (owner !== mID) return;
      this.memory[i] = 0;
      freed++;
    });
    return freed;
  }
}

module.exports = { Allocator };
