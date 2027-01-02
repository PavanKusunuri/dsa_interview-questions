from collections import Counter

def largest_integer(nums: list[int], k: int) -> int:
    count = Counter()
    for i in range(len(nums) - k + 1):
        count.update(set(nums[i:i + k]))
    return max((x for x, c in count.items() if c == 1), default=-1)
