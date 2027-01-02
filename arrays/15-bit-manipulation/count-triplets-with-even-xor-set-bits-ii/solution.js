function tripletCount(a, b, c) {
  let ways = [1n, 0n];
  for (const array of [a, b, c]) {
    let odd = 0;
    for (let x of array) {
      let parity = 0;
      for (; x; x &= x - 1) parity ^= 1;
      odd += parity;
    }
    const even = BigInt(array.length - odd);
    ways = [ways[0] * even + ways[1] * BigInt(odd), ways[0] * BigInt(odd) + ways[1] * even];
  }
  return Number(ways[0]);
}

module.exports = { tripletCount };
