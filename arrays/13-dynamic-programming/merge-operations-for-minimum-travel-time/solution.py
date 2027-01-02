from functools import cache
from itertools import accumulate
from math import inf

def min_travel_time(l: int, n: int, k: int, position: list[int], time: list[int]) -> int:
    prefix = [0, *accumulate(time)]

    @cache
    def best(previous, i, left):
        if i == n - 1:
            return 0 if left == 0 else inf
        rate = prefix[i + 1] - prefix[previous + 1]
        return min(
            (position[j] - position[i]) * rate + best(i, j, left - (j - i - 1))
            for j in range(i + 1, min(n, i + left + 2))
        )

    return best(-1, 0, k)
