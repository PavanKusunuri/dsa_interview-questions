from collections import Counter

class DetectSquares:
    def __init__(self):
        self.count_of = Counter()

    def add(self, point):
        self.count_of[tuple(point)] += 1

    def count(self, point):
        x, y = point
        total = 0
        for (a, b), c in list(self.count_of.items()):
            if a != x and abs(a - x) == abs(b - y):
                total += c * self.count_of[a, y] * self.count_of[x, b]
        return total
