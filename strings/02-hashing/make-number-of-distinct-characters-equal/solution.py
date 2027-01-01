from collections import Counter

def is_it_possible(word1: str, word2: str) -> bool:
    a, b = Counter(word1), Counter(word2)
    for x in list(a):
        for y in list(b):
            na = a - Counter(x) + Counter(y)
            nb = b - Counter(y) + Counter(x)
            if len(na) == len(nb):
                return True
    return False
