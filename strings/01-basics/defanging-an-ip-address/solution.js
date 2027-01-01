function defangIpAddr(address) {
  return address.split('.').join('[.]');
}

module.exports = { defangIpAddr };
