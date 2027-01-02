class RLEIterator:
    def __init__(self, encoding):
        self.runs = list(encoding)
        self.at = 0

    def next(self, n):
        while self.at < len(self.runs):
            if n <= self.runs[self.at]:
                self.runs[self.at] -= n
                return self.runs[self.at + 1]
            n -= self.runs[self.at]
            self.at += 2
        return -1
