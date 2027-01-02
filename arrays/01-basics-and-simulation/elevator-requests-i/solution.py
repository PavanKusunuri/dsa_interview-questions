from itertools import pairwise

def elevator_requests(n: int, requests: list[int]) -> int:
    return sum(abs(b - a) for a, b in pairwise([0, *requests]))
