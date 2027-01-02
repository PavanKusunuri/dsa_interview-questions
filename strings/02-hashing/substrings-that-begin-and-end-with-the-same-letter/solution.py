def number_of_substrings(s: str) -> int:
    seen: dict[str, int] = {}
    total = 0
    for c in s:
        seen[c] = seen.get(c, 0) + 1
        total += seen[c]
    return total
