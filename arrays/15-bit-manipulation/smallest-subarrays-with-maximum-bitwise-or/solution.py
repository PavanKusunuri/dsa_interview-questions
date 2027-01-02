def smallest_subarrays(nums: list[int]) -> list[int]:
    nearest = [0] * 31
    result = [0] * len(nums)
    for i in range(len(nums) - 1, -1, -1):
        for bit in range(31):
            if nums[i] >> bit & 1:
                nearest[bit] = i
        result[i] = max(1, max(nearest) - i + 1)
    return result
