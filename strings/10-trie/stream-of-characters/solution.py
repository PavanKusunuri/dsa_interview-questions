class StreamChecker:
    def __init__(self, words: list[str]):
        self.root = {}
        self.history: list[str] = []
        for word in words:
            node = self.root
            for c in reversed(word):
                node = node.setdefault(c, {})
            node["$"] = True

    def query(self, letter: str) -> bool:
        self.history.append(letter)
        node = self.root
        for c in reversed(self.history):
            if c not in node:
                return False
            node = node[c]
            if "$" in node:
                return True
        return False
