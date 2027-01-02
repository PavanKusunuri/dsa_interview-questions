function minimumCosts(regular, express, expressCost) {
  let onRegular = 0;
  let onExpress = expressCost;
  return regular.map((r, i) => {
    [onRegular, onExpress] = [Math.min(onRegular, onExpress) + r, Math.min(onExpress, onRegular + expressCost) + express[i]];
    return Math.min(onRegular, onExpress);
  });
}

module.exports = { minimumCosts };
