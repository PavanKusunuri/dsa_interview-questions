class ValidWordAbbr:
    def __init__(self, dictionary: list[str]):
        self.words: dict[str, set] = {}
        for word in dictionary:
            self.words.setdefault(self._key(word), set()).add(word)

    @staticmethod
    def _key(word: str) -> str:
        return word if len(word) < 3 else f"{word[0]}{len(word) - 2}{word[-1]}"

    def is_unique(self, word: str) -> bool:
        return self.words.get(self._key(word), set()) <= {word}
