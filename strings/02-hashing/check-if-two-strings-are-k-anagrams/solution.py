from collections import Counter

def are_k_anagrams(a: str, b: str, k: int) -> bool:
    return len(a) == len(b) and sum((Counter(a) - Counter(b)).values()) <= k
