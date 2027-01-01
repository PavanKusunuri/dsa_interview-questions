def max_length_between_equal_characters(s: str) -> int:
    first: dict[str, int] = {}
    best = -1
    for i, c in enumerate(s):
        best = max(best, i - first.setdefault(c, i) - 1)
    return best
