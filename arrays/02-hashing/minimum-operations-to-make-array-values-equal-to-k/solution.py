def min_operations(nums: list[int], k: int) -> int:
    return -1 if min(nums) < k else len({x for x in nums if x > k})
