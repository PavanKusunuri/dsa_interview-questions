from math import inf

def find_longest_chain(pairs: list[list[int]]) -> int:
    count, end = 0, -inf
    for a, b in sorted(pairs, key=lambda p: p[1]):
        if a > end:
            count, end = count + 1, b
    return count
