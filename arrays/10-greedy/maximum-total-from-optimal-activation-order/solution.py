from collections import defaultdict
from heapq import nlargest

def max_total(value: list[int], limit: list[int]) -> int:
    groups = defaultdict(list)
    for v, cap in zip(value, limit):
        groups[cap].append(v)
    return sum(sum(nlargest(cap, values)) for cap, values in groups.items())
