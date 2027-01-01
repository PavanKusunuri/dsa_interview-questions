function countSeniors(details) {
  return details.filter((d) => Number(d.slice(11, 13)) > 60).length;
}

module.exports = { countSeniors };
