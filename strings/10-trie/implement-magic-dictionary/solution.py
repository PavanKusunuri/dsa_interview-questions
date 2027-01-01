class MagicDictionary:
    def __init__(self):
        self.by_length: dict[int, list[str]] = {}

    def build_dict(self, dictionary: list[str]) -> None:
        for word in dictionary:
            self.by_length.setdefault(len(word), []).append(word)

    def search(self, search_word: str) -> bool:
        return any(sum(a != b for a, b in zip(word, search_word)) == 1
                   for word in self.by_length.get(len(search_word), []))
