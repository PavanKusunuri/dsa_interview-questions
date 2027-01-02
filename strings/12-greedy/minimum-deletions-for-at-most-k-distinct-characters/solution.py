from collections import Counter

def min_deletion(s: str, k: int) -> int:
    counts = sorted(Counter(s).values())
    return sum(counts[:max(0, len(counts) - k)])
