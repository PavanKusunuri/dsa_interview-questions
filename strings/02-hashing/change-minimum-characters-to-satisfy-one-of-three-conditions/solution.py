from collections import Counter

def min_characters(a: str, b: str) -> int:
    ca, cb = Counter(a), Counter(b)
    best = len(a) + len(b) - max((ca + cb).values())
    low_a = low_b = 0
    for c in "abcdefghijklmnopqrstuvwxy":
        low_a += ca[c]
        low_b += cb[c]
        best = min(best, len(a) - low_a + low_b, len(b) - low_b + low_a)
    return best
