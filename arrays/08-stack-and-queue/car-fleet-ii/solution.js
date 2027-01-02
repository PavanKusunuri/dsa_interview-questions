function getCollisionTimes(cars) {
  const result = new Array(cars.length).fill(-1);
  const stack = [];
  for (let i = cars.length - 1; i >= 0; i--) {
    const [position, speed] = cars[i];
    while (stack.length) {
      const j = stack[stack.length - 1];
      const [other, slower] = cars[j];
      if (speed > slower) {
        const time = (other - position) / (speed - slower);
        if (result[j] < 0 || time <= result[j]) {
          result[i] = time;
          break;
        }
      }
      stack.pop();
    }
    stack.push(i);
  }
  return result;
}

module.exports = { getCollisionTimes };
