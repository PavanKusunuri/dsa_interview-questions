function corpFlightBookings(bookings, n) {
  const change = new Array(n + 1).fill(0);
  for (const [first, last, seats] of bookings) {
    change[first - 1] += seats;
    change[last] -= seats;
  }
  let total = 0;
  return change.slice(0, n).map((c) => (total += c));
}

module.exports = { corpFlightBookings };
