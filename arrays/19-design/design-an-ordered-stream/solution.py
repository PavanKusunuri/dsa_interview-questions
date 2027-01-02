class OrderedStream:
    def __init__(self, n):
        self.values = [None] * (n + 2)
        self.next = 1

    def insert(self, id_key, value):
        self.values[id_key] = value
        start = self.next
        while self.values[self.next] is not None:
            self.next += 1
        return self.values[start:self.next]
