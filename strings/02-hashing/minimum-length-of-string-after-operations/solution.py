from collections import Counter

def minimum_length(s: str) -> int:
    return sum(1 if v % 2 else 2 for v in Counter(s).values())
