from itertools import combinations

class CombinationIterator:
    def __init__(self, characters: str, combination_length: int):
        self.items = ["".join(c) for c in combinations(characters, combination_length)]
        self.index = 0

    def next(self) -> str:
        self.index += 1
        return self.items[self.index - 1]

    def has_next(self) -> bool:
        return self.index < len(self.items)
