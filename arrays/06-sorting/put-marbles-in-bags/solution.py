from itertools import pairwise

def put_marbles(weights: list[int], k: int) -> int:
    cuts = sorted(a + b for a, b in pairwise(weights))
    return sum(cuts[len(cuts) - k + 1:]) - sum(cuts[:k - 1])
