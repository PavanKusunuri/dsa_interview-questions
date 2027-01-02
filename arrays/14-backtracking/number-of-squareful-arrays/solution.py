from collections import Counter
from math import isqrt

def num_squareful_perms(nums: list[int]) -> int:
    count = Counter(nums)
    fits = {a: [b for b in count if isqrt(a + b) ** 2 == a + b] for a in count}

    def extend(value, left):
        count[value] -= 1
        total = 1 if left == 1 else sum(extend(b, left - 1) for b in fits[value] if count[b])
        count[value] += 1
        return total

    return sum(extend(value, len(nums)) for value in count)
