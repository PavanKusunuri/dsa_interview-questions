def number_of_special_substrings(s: str) -> int:
    last: dict[str, int] = {}
    start = total = 0
    for i, c in enumerate(s):
        start = max(start, last.get(c, -1) + 1)
        last[c] = i
        total += i - start + 1
    return total
