def beautiful_indices_small(s: str, a: str, b: str, k: int) -> list[int]:
    def find(word: str) -> list[int]:
        return [i for i in range(len(s) - len(word) + 1) if s.startswith(word, i)]

    others = find(b)
    return [i for i in find(a) if any(abs(i - j) <= k for j in others)]
