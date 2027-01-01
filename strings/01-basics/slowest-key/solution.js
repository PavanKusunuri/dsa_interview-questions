function slowestKey(releaseTimes, keysPressed) {
  let best = releaseTimes[0];
  let key = keysPressed[0];
  for (let i = 1; i < releaseTimes.length; i++) {
    const held = releaseTimes[i] - releaseTimes[i - 1];
    if (held > best || (held === best && keysPressed[i] > key)) {
      best = held;
      key = keysPressed[i];
    }
  }
  return key;
}

module.exports = { slowestKey };
