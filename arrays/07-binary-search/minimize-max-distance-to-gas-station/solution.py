from itertools import pairwise
from math import ceil

def minmax_gas_dist(stations, k):
    low, high = 0.0, float(stations[-1] - stations[0])
    while high - low > 1e-7:
        mid = (low + high) / 2
        if sum(ceil((b - a) / mid) - 1 for a, b in pairwise(stations)) <= k:
            high = mid
        else:
            low = mid
    return high
