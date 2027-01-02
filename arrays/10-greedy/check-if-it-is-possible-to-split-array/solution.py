from itertools import pairwise

def can_split_array(nums: list[int], m: int) -> bool:
    return len(nums) <= 2 or any(a + b >= m for a, b in pairwise(nums))
