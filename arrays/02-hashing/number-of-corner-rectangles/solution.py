from collections import Counter
from itertools import combinations

def count_corner_rectangles(grid):
    pairs = Counter()
    total = 0
    for row in grid:
        for pair in combinations([c for c, v in enumerate(row) if v], 2):
            total += pairs[pair]
            pairs[pair] += 1
    return total
