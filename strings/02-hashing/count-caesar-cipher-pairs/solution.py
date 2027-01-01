def count_caesar_pairs(words: list[str]) -> int:
    seen: dict[tuple, int] = {}
    total = 0
    for w in words:
        key = tuple((ord(c) - ord(w[0])) % 26 for c in w)
        total += seen.get(key, 0)
        seen[key] = seen.get(key, 0) + 1
    return total
