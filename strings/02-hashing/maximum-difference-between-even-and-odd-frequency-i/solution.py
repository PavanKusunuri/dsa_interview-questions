from collections import Counter

def max_difference(s: str) -> int:
    counts = Counter(s).values()
    return max(v for v in counts if v % 2) - min(v for v in counts if v % 2 == 0)
