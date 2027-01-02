from collections import deque

def find_shortest_path(master):
    # LeetCode passes a GridMaster; the tests pass the grid (-1 robot, 0 wall, 1 empty, 2 target)
    if isinstance(master, list):
        master = GridRobot(master)
    moves = {"U": (-1, 0, "D"), "D": (1, 0, "U"), "L": (0, -1, "R"), "R": (0, 1, "L")}
    cells = {(0, 0): master.isTarget()}
    path = [((0, 0), iter(moves), None)]
    while path:
        (r, c), remaining, back = path[-1]
        for d in remaining:
            dr, dc, reverse = moves[d]
            following = (r + dr, c + dc)
            if following not in cells and master.canMove(d):
                master.move(d)
                cells[following] = master.isTarget()
                path.append((following, iter(moves), reverse))
                break
        else:
            path.pop()
            if back:
                master.move(back)
    queue = deque([((0, 0), 0)])
    seen = {(0, 0)}
    while queue:
        (r, c), steps = queue.popleft()
        if cells[r, c]:
            return steps
        for dr, dc, _ in moves.values():
            following = (r + dr, c + dc)
            if following in cells and following not in seen:
                seen.add(following)
                queue.append((following, steps + 1))
    return -1


class GridRobot:
    """A stand-in for LeetCode's GridMaster."""

    def __init__(self, grid):
        self.grid = grid
        self.at = next((r, c) for r, row in enumerate(grid) for c, v in enumerate(row) if v == -1)

    def _next(self, direction):
        dr, dc = {"U": (-1, 0), "D": (1, 0), "L": (0, -1), "R": (0, 1)}[direction]
        return self.at[0] + dr, self.at[1] + dc

    def canMove(self, direction):
        r, c = self._next(direction)
        return 0 <= r < len(self.grid) and 0 <= c < len(self.grid[0]) and self.grid[r][c] != 0

    def move(self, direction):
        if self.canMove(direction):
            self.at = self._next(direction)

    def isTarget(self):
        return self.grid[self.at[0]][self.at[1]] == 2
