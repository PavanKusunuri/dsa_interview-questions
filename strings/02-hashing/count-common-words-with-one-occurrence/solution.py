from collections import Counter

def count_common_once(words1: list[str], words2: list[str]) -> int:
    once = lambda words: {w for w, n in Counter(words).items() if n == 1}
    return len(once(words1) & once(words2))
