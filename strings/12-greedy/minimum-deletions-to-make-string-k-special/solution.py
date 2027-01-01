from collections import Counter

def minimum_deletions_k_special(word: str, k: int) -> int:
    freq = list(Counter(word).values())
    return min(sum(f if f < low else max(0, f - low - k) for f in freq) for low in freq)
