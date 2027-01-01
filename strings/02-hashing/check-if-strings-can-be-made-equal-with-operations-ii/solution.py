from collections import Counter

def check_strings(s1: str, s2: str) -> bool:
    return all(Counter(s1[p::2]) == Counter(s2[p::2]) for p in (0, 1))
