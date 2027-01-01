class WordFilter:
    def __init__(self, words: list[str]):
        self.index = {}
        for i, word in enumerate(words):
            for p in range(len(word) + 1):
                for s in range(len(word) + 1):
                    self.index[word[:p], word[s:]] = i

    def f(self, prefix: str, suffix: str) -> int:
        return self.index.get((prefix, suffix), -1)
