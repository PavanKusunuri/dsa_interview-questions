from collections import Counter

def can_construct_k(s: str, k: int) -> bool:
    return sum(n % 2 for n in Counter(s).values()) <= k <= len(s)
