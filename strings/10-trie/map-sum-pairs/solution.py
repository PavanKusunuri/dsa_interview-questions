class MapSum:
    def __init__(self):
        self.values = {}
        self.totals = {}

    def insert(self, key: str, value: int) -> None:
        delta = value - self.values.get(key, 0)
        self.values[key] = value
        for i in range(1, len(key) + 1):
            prefix = key[:i]
            self.totals[prefix] = self.totals.get(prefix, 0) + delta

    def sum(self, prefix: str) -> int:
        return self.totals.get(prefix, 0)
