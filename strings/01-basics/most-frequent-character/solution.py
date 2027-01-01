from collections import Counter

def max_occurring_char(s: str) -> str:
    count = Counter(s)
    return min(count, key=lambda c: (-count[c], c))
