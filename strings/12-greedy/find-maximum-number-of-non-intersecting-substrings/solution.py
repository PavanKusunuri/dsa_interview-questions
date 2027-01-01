def max_disjoint_substrings(word: str) -> int:
    first: dict[str, int] = {}
    count = 0
    for i, c in enumerate(word):
        if c not in first:
            first[c] = i
        elif i - first[c] >= 3:
            count += 1
            first.clear()
    return count
