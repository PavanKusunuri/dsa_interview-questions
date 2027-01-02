def can_partition(nums: list[int]) -> bool:
    total = sum(nums)
    reach = 1
    for x in nums:
        reach |= reach << x
    return total % 2 == 0 and bool(reach >> total // 2 & 1)
