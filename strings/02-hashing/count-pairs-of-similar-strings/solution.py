def similar_pairs(words: list[str]) -> int:
    seen: dict[frozenset, int] = {}
    total = 0
    for w in words:
        key = frozenset(w)
        total += seen.get(key, 0)
        seen[key] = seen.get(key, 0) + 1
    return total
