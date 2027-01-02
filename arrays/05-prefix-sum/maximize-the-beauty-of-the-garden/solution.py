from itertools import accumulate
from math import inf

def maximum_beauty(flowers):
    positive = [0, *accumulate(max(x, 0) for x in flowers)]
    first = {}
    best = -inf
    for i, x in enumerate(flowers):
        if x in first:
            best = max(best, 2 * x + positive[i] - positive[first[x] + 1])
        else:
            first[x] = i
    return best
