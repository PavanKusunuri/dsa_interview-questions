from collections import Counter
from itertools import groupby

def max_same_length_runs(s: str) -> int:
    return max(Counter(sum(1 for _ in g) for _, g in groupby(s)).values())
