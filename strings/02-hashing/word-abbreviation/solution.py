def words_abbreviation(words: list[str]) -> list[str]:
    def short(word: str, size: int) -> str:
        skipped = len(word) - size - 1
        return f"{word[:size]}{skipped}{word[-1]}" if skipped > 1 else word

    size = [1] * len(words)
    result = [short(w, 1) for w in words]
    while True:
        groups: dict[str, list[int]] = {}
        for i, a in enumerate(result):
            groups.setdefault(a, []).append(i)
        clashes = [g for g in groups.values() if len(g) > 1]
        if not clashes:
            return result
        for group in clashes:
            for i in group:
                size[i] += 1
                result[i] = short(words[i], size[i])
