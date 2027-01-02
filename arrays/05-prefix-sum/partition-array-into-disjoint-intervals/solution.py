def partition_disjoint(nums: list[int]) -> int:
    length, left_max, seen_max = 1, nums[0], nums[0]
    for i, x in enumerate(nums):
        seen_max = max(seen_max, x)
        if x < left_max:
            length, left_max = i + 1, seen_max
    return length
