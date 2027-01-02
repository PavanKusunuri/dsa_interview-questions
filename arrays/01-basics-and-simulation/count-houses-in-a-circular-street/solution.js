// A stand-in for LeetCode's Street
function streetOf(states) {
  const doors = [...states];
  let at = 0;
  return {
    openDoor: () => (doors[at] = 1),
    closeDoor: () => (doors[at] = 0),
    isDoorOpen: () => doors[at] === 1,
    moveRight: () => (at = (at + 1) % doors.length),
    moveLeft: () => (at = (at + doors.length - 1) % doors.length),
  };
}

function houseCount(street, k) {
  // LeetCode passes a Street object; the tests pass the array of door states
  const s = Array.isArray(street) ? streetOf(street) : street;
  for (let i = 0; i < k; i++) {
    s.closeDoor();
    s.moveRight();
  }
  s.openDoor();
  s.moveRight();
  let count = 1;
  while (!s.isDoorOpen()) {
    s.moveRight();
    count++;
  }
  return count;
}

module.exports = { houseCount };
