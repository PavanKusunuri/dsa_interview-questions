def residue_prefixes(s: str) -> int:
    seen: set = set()
    total = 0
    for i, c in enumerate(s, 1):
        seen.add(c)
        total += len(seen) == i % 3
    return total
