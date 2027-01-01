from collections import Counter

def check_almost_equivalent(word1: str, word2: str) -> bool:
    difference = Counter(word1)
    difference.subtract(word2)
    return all(abs(v) <= 3 for v in difference.values())
