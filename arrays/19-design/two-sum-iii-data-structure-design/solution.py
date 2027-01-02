from collections import Counter

class TwoSum:
    def __init__(self):
        self.count = Counter()

    def add(self, number: int) -> None:
        self.count[number] += 1

    def find(self, value: int) -> bool:
        return any(value - x in self.count and (value != 2 * x or self.count[x] > 1) for x in self.count)
