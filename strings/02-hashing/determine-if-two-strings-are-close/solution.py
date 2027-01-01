from collections import Counter

def close_strings(word1: str, word2: str) -> bool:
    a, b = Counter(word1), Counter(word2)
    return a.keys() == b.keys() and sorted(a.values()) == sorted(b.values())
