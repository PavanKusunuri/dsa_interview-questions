import heapq

class AutocompleteSystem:
    def __init__(self, sentences: list[str], times: list[int]):
        self.count = dict(zip(sentences, times))
        self.typed = ""
        self.candidates = list(self.count)

    def input(self, c: str) -> list[str]:
        if c == "#":
            self.count[self.typed] = self.count.get(self.typed, 0) + 1
            self.typed, self.candidates = "", list(self.count)
            return []
        self.typed += c
        self.candidates = [s for s in self.candidates if s.startswith(self.typed)]
        return heapq.nsmallest(3, self.candidates, key=lambda s: (-self.count[s], s))
