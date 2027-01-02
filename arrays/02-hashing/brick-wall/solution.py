from collections import Counter
from itertools import accumulate

def least_bricks(wall: list[list[int]]) -> int:
    edges = Counter()
    for row in wall:
        edges.update(accumulate(row[:-1]))
    return len(wall) - max(edges.values(), default=0)
