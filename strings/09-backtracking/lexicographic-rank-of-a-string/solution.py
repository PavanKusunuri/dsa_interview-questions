from math import factorial

def lexicographic_rank(s: str) -> int:
    rank = 1
    for i, c in enumerate(s):
        smaller = sum(x < c for x in s[i + 1:])
        rank += smaller * factorial(len(s) - i - 1)
    return rank
