from collections import defaultdict

def distance(nums: list[int]) -> list[int]:
    groups = defaultdict(list)
    for i, x in enumerate(nums):
        groups[x].append(i)
    result = [0] * len(nums)
    for group in groups.values():
        total, left = sum(group), 0
        for k, i in enumerate(group):
            result[i] = i * k - left + (total - left - i) - i * (len(group) - k - 1)
            left += i
    return result
