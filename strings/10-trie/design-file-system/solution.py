class PathSystem:
    def __init__(self):
        self.values = {"": 0}

    def create_path(self, path: str, value: int) -> bool:
        parent = path.rsplit("/", 1)[0]
        if path in self.values or parent not in self.values:
            return False
        self.values[path] = value
        return True

    def get(self, path: str) -> int:
        return self.values.get(path, -1)
