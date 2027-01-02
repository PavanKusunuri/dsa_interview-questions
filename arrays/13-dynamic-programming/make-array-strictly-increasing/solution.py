from bisect import bisect_right
from math import inf

def make_array_increasing(arr1: list[int], arr2: list[int]) -> int:
    options = sorted(set(arr2))
    states = {-1: 0}
    for x in arr1:
        following = {}
        for last, used in states.items():
            if x > last:
                following[x] = min(following.get(x, inf), used)
            i = bisect_right(options, last)
            if i < len(options):
                value = options[i]
                following[value] = min(following.get(value, inf), used + 1)
        states = following
    return min(states.values(), default=-1)
