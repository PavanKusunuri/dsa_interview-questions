class Trie:
    def __init__(self):
        self.root = {"pass": 0, "end": 0}

    def insert(self, word: str) -> None:
        node = self.root
        for c in word:
            node = node.setdefault(c, {"pass": 0, "end": 0})
            node["pass"] += 1
        node["end"] += 1

    def _find(self, text: str) -> dict:
        node = self.root
        for c in text:
            node = node.get(c)
            if node is None:
                return {"pass": 0, "end": 0}
        return node

    def count_words_equal_to(self, word: str) -> int:
        return self._find(word)["end"]

    def count_words_starting_with(self, prefix: str) -> int:
        return self._find(prefix)["pass"]

    def erase(self, word: str) -> None:
        node = self.root
        for c in word:
            node = node[c]
            node["pass"] -= 1
        node["end"] -= 1
