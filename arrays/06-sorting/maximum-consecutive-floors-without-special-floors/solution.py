from itertools import pairwise

def max_consecutive(bottom: int, top: int, special: list[int]) -> int:
    floors = [bottom - 1, *sorted(special), top + 1]
    return max(b - a - 1 for a, b in pairwise(floors))
