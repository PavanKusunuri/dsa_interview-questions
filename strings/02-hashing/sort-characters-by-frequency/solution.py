from collections import Counter

def frequency_sort(s: str) -> str:
    count = Counter(s)
    return "".join(c * count[c] for c in sorted(count, key=lambda c: (-count[c], c)))
