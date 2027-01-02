function badSensor(sensor1, sensor2) {
  const n = sensor1.length;
  let i = 0;
  while (i < n && sensor1[i] === sensor2[i]) i++;
  if (i >= n - 1) return -1;
  const shifted = (a, b) => {
    for (let j = i; j < n - 1; j++) if (a[j] !== b[j + 1]) return false;
    return true;
  };
  const first = shifted(sensor1, sensor2);
  const second = shifted(sensor2, sensor1);
  if (first === second) return -1;
  return first ? 1 : 2;
}

module.exports = { badSensor };
