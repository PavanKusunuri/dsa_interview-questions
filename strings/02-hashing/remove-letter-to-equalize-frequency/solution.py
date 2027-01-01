from collections import Counter

def equal_frequency(word: str) -> bool:
    count = Counter(word)
    for c in count:
        rest = count - Counter(c)
        if len(set(rest.values())) == 1:
            return True
    return False
