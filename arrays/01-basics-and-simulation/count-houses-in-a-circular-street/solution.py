def house_count(street, k):
    # LeetCode passes a Street object; the tests pass the list of door states
    if isinstance(street, list):
        street = _Street(street)
    for _ in range(k):
        street.closeDoor()
        street.moveRight()
    street.openDoor()
    street.moveRight()
    count = 1
    while not street.isDoorOpen():
        street.moveRight()
        count += 1
    return count


class _Street:
    """A stand-in for LeetCode's Street."""

    def __init__(self, doors):
        self.doors = doors[:]
        self.at = 0

    def openDoor(self):
        self.doors[self.at] = 1

    def closeDoor(self):
        self.doors[self.at] = 0

    def isDoorOpen(self):
        return self.doors[self.at] == 1

    def moveRight(self):
        self.at = (self.at + 1) % len(self.doors)

    def moveLeft(self):
        self.at = (self.at - 1) % len(self.doors)
