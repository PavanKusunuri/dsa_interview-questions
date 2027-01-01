import heapq
from collections import Counter

def top_k_frequent(words: list[str], k: int) -> list[str]:
    count = Counter(words)
    return heapq.nsmallest(k, count, key=lambda w: (-count[w], w))
