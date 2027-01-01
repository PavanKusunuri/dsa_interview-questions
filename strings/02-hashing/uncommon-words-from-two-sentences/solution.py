from collections import Counter

def uncommon_from_sentences(s1: str, s2: str) -> list[str]:
    return [w for w, n in Counter(s1.split() + s2.split()).items() if n == 1]
