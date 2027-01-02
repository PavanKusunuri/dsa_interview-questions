from collections import Counter

def most_frequent_even(nums: list[int]) -> int:
    count = Counter(x for x in nums if x % 2 == 0)
    return min(count, key=lambda x: (-count[x], x), default=-1)
