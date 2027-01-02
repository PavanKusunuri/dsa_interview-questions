from collections import Counter
from math import inf

def min_changes(nums: list[int], k: int) -> int:
    best = [0] + [inf] * 1023
    for i in range(k):
        group = nums[i::k]
        counts = Counter(group)
        floor = min(best) + len(group)
        current = [floor] * 1024
        for value, count in counts.items():
            cost = len(group) - count
            for x in range(1024):
                candidate = best[x ^ value] + cost
                if candidate < current[x]:
                    current[x] = candidate
        best = current
    return best[0]
