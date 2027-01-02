from collections import Counter

def find_lucky(arr: list[int]) -> int:
    return max((x for x, c in Counter(arr).items() if x == c), default=-1)
