function elevatorRequests(n, requests) {
  return requests.reduce((total, x, i) => total + Math.abs(x - (i ? requests[i - 1] : 0)), 0);
}

module.exports = { elevatorRequests };
