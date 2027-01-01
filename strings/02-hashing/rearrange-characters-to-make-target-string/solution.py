from collections import Counter

def rearrange_characters(s: str, target: str) -> int:
    have = Counter(s)
    return min(have[c] // need for c, need in Counter(target).items())
