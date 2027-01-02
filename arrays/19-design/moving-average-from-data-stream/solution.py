from collections import deque

class MovingAverage:
    def __init__(self, size):
        self.window = deque(maxlen=size)
        self.total = 0

    def next(self, val: int) -> float:
        if len(self.window) == self.window.maxlen:
            self.total -= self.window[0]
        self.window.append(val)
        self.total += val
        return self.total / len(self.window)
