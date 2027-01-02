from heapq import heappush, heappop
from math import inf

def find_shortest_path(master):
    # LeetCode passes a GridMaster; the tests pass {"grid", "start", "target"}
    if isinstance(master, dict):
        master = CostRobot(master)
    moves = {"U": (-1, 0, "D"), "D": (1, 0, "U"), "L": (0, -1, "R"), "R": (0, 1, "L")}
    cost = {(0, 0): 0}
    target = (0, 0) if master.isTarget() else None
    path = [((0, 0), iter(moves), None)]
    while path:
        (r, c), remaining, back = path[-1]
        for d in remaining:
            dr, dc, reverse = moves[d]
            following = (r + dr, c + dc)
            if following not in cost and master.canMove(d):
                cost[following] = master.move(d)
                if master.isTarget():
                    target = following
                path.append((following, iter(moves), reverse))
                break
        else:
            path.pop()
            if back:
                master.move(back)
    if target is None:
        return -1
    best = {(0, 0): 0}
    heap = [(0, 0, 0)]
    while heap:
        total, r, c = heappop(heap)
        if (r, c) == target:
            return total
        for dr, dc, _ in moves.values():
            following = (r + dr, c + dc)
            if following in cost and total + cost[following] < best.get(following, inf):
                best[following] = total + cost[following]
                heappush(heap, (best[following], *following))
    return -1


class CostRobot:
    """A stand-in for LeetCode's GridMaster."""

    def __init__(self, spec):
        self.grid = spec["grid"]
        self.at = tuple(spec["start"])
        self.goal = tuple(spec["target"])

    def _next(self, direction):
        dr, dc = {"U": (-1, 0), "D": (1, 0), "L": (0, -1), "R": (0, 1)}[direction]
        return self.at[0] + dr, self.at[1] + dc

    def canMove(self, direction):
        r, c = self._next(direction)
        return 0 <= r < len(self.grid) and 0 <= c < len(self.grid[0]) and self.grid[r][c] != 0

    def move(self, direction):
        if not self.canMove(direction):
            return -1
        self.at = self._next(direction)
        return self.grid[self.at[0]][self.at[1]]

    def isTarget(self):
        return self.at == self.goal
