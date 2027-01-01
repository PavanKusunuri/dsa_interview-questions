def find_and_replace_pattern(words: list[str], pattern: str) -> list[str]:
    def shape(w: str) -> list[int]:
        first: dict[str, int] = {}
        return [first.setdefault(c, len(first)) for c in w]

    target = shape(pattern)
    return [w for w in words if shape(w) == target]
