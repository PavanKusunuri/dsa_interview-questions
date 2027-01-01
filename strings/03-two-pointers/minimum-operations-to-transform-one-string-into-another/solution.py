from collections import Counter

def min_front_moves(a: str, b: str) -> int:
    if Counter(a) != Counter(b):
        return -1
    j = len(b) - 1
    for c in reversed(a):
        if j >= 0 and c == b[j]:
            j -= 1
    return j + 1
