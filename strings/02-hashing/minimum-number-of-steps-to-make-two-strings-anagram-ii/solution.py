from collections import Counter

def min_steps(s: str, t: str) -> int:
    a, b = Counter(s), Counter(t)
    return sum(((a - b) + (b - a)).values())
