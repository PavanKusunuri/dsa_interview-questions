from collections import Counter, deque

class FirstUnique:
    def __init__(self, nums):
        self.count = Counter()
        self.queue = deque()
        for x in nums:
            self.add(x)

    def show_first_unique(self) -> int:
        while self.queue and self.count[self.queue[0]] > 1:
            self.queue.popleft()
        return self.queue[0] if self.queue else -1

    def add(self, value: int) -> None:
        self.count[value] += 1
        if self.count[value] == 1:
            self.queue.append(value)
