from bisect import bisect_right
from math import inf

class SnapshotArray:
    def __init__(self, length):
        self.history = [[(0, 0)] for _ in range(length)]
        self.snaps = 0

    def set(self, index, val):
        changes = self.history[index]
        if changes[-1][0] == self.snaps:
            changes[-1] = (self.snaps, val)
        else:
            changes.append((self.snaps, val))

    def snap(self):
        self.snaps += 1
        return self.snaps - 1

    def get(self, index, snap_id):
        changes = self.history[index]
        return changes[bisect_right(changes, (snap_id, inf)) - 1][1]
