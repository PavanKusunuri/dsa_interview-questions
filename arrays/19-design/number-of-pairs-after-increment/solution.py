from collections import Counter
from math import isqrt

def number_of_pairs(nums1: list[int], nums2: list[int], queries: list[list[int]]) -> list[int]:
    values = nums2[:]
    size = 2 * isqrt(len(values)) + 1
    counts = [Counter(values[s:s + size]) for s in range(0, len(values), size)]
    lazy = [0] * len(counts)
    result = []
    for query in queries:
        if query[0] == 1:
            _, x, y, val = query
            for b in range(x // size, y // size + 1):
                start = b * size
                end = min(start + size, len(values)) - 1
                if x <= start and end <= y:
                    lazy[b] += val
                    continue
                count = counts[b]
                for i in range(max(x, start), min(y, end) + 1):
                    count[values[i]] -= 1
                    values[i] += val
                    count[values[i]] += 1
        else:
            total = query[1]
            result.append(sum(count.get(total - add - a, 0) for count, add in zip(counts, lazy) for a in nums1))
    return result
