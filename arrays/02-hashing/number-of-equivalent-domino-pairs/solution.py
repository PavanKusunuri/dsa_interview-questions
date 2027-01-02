from collections import Counter

def num_equiv_domino_pairs(dominoes: list[list[int]]) -> int:
    return sum(c * (c - 1) // 2 for c in Counter(tuple(sorted(d)) for d in dominoes).values())
