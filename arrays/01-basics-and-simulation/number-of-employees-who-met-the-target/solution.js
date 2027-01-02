function numberOfEmployeesWhoMetTarget(hours, target) {
  return hours.filter((h) => h >= target).length;
}

module.exports = { numberOfEmployeesWhoMetTarget };
