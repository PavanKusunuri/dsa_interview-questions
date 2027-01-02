def minimum_size(nums: list[int], max_operations: int) -> int:
    low, high = 1, max(nums)
    while low < high:
        mid = (low + high) // 2
        if sum((x - 1) // mid for x in nums) <= max_operations:
            high = mid
        else:
            low = mid + 1
    return low
