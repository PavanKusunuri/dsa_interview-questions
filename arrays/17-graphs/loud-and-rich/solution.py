from collections import defaultdict
from functools import lru_cache

def loud_and_rich(richer: list[list[int]], quiet: list[int]) -> list[int]:
    above = defaultdict(list)
    for a, b in richer:
        above[b].append(a)

    @lru_cache(None)
    def best(x):
        return min([x, *(best(y) for y in above[x])], key=quiet.__getitem__)

    return [best(x) for x in range(len(quiet))]
