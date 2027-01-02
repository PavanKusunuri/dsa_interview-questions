from collections import Counter

def minimum_keypresses(s: str) -> int:
    counts = sorted(Counter(s).values(), reverse=True)
    return sum(v * (i // 9 + 1) for i, v in enumerate(counts))
