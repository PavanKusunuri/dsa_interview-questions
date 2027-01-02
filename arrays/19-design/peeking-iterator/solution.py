class PeekingIterator:
    _END = object()

    def __init__(self, iterator):
        self.source = iter(iterator)
        self.ahead = next(self.source, self._END)

    def peek(self):
        return self.ahead

    def next(self):
        value, self.ahead = self.ahead, next(self.source, self._END)
        return value

    def has_next(self):
        return self.ahead is not self._END
