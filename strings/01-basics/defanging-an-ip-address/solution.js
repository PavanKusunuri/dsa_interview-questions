function defangIPaddr(address) {
  return address.split('.').join('[.]');
}

module.exports = { defangIPaddr };
