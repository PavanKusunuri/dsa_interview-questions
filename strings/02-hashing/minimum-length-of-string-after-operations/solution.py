from collections import Counter

def minimum_length_after_operations(s: str) -> int:
    return sum(1 if v % 2 else 2 for v in Counter(s).values())
