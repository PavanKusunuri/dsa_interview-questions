def min_flips_coherent(s: str) -> int:
    ones = s.count("1")
    best = min(max(0, ones - 1), len(s) - ones)
    if len(s) >= 2:
        best = min(best, (s[0] != "1") + (s[-1] != "1") + s[1:-1].count("1"))
    return best
