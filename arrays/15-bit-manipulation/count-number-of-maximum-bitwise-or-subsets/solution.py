from collections import Counter

def count_max_or_subsets(nums: list[int]) -> int:
    ways = Counter([0])
    for x in nums:
        for value, count in list(ways.items()):
            ways[value | x] += count
    return ways[max(ways)]
