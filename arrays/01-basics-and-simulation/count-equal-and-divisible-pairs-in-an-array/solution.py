from itertools import combinations

def count_pairs(nums: list[int], k: int) -> int:
    return sum(nums[i] == nums[j] and i * j % k == 0 for i, j in combinations(range(len(nums)), 2))
