from collections import Counter

def prefix_connected_groups(words: list[str], k: int) -> int:
    count = Counter(w[:k] for w in words if len(w) >= k)
    return sum(v >= 2 for v in count.values())
