from collections import Counter

def word_subsets(words1: list[str], words2: list[str]) -> list[str]:
    need = Counter()
    for word in words2:
        need |= Counter(word)
    return [w for w in words1 if not need - Counter(w)]
