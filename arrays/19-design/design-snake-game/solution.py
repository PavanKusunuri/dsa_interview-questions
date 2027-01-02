from collections import deque

class SnakeGame:
    def __init__(self, width, height, food):
        self.width, self.height = width, height
        self.food = deque(map(tuple, food))
        self.body = deque([(0, 0)])
        self.cells = {(0, 0)}

    def move(self, direction: str) -> int:
        dr, dc = {"U": (-1, 0), "D": (1, 0), "L": (0, -1), "R": (0, 1)}[direction]
        r, c = self.body[-1][0] + dr, self.body[-1][1] + dc
        if not (0 <= r < self.height and 0 <= c < self.width):
            return -1
        if self.food and self.food[0] == (r, c):
            self.food.popleft()
        else:
            self.cells.remove(self.body.popleft())
        if (r, c) in self.cells:
            return -1
        self.body.append((r, c))
        self.cells.add((r, c))
        return len(self.body) - 1
