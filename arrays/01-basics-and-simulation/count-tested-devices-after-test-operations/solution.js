function countTestedDevices(batteryPercentages) {
  return batteryPercentages.reduce((tested, battery) => tested + (battery > tested ? 1 : 0), 0);
}

module.exports = { countTestedDevices };
