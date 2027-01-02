from bisect import bisect_left
from itertools import accumulate

def simple_graph_exists(degrees):
    d = sorted(degrees, reverse=True)
    n = len(d)
    prefix = [0, *accumulate(d)]
    if prefix[n] % 2:
        return False
    ascending = d[::-1]
    for r in range(1, n + 1):
        # the first `split` entries of d are at least r
        split = n - bisect_left(ascending, r)
        capped = max(split - r, 0)
        rest = prefix[n] - prefix[max(split, r)]
        if prefix[r] > r * (r - 1) + capped * r + rest:
            return False
    return True
