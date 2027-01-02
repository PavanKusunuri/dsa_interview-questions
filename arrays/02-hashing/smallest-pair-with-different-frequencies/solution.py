from collections import Counter

def min_distinct_freq_pair(nums: list[int]) -> list[int]:
    count = Counter(nums)
    values = sorted(count)
    for y in values[1:]:
        if count[y] != count[values[0]]:
            return [values[0], y]
    return [-1, -1]
