def sum_of_good_numbers(nums: list[int], k: int) -> int:
    n = len(nums)
    return sum(
        x for i, x in enumerate(nums)
        if (i < k or x > nums[i - k]) and (i + k >= n or x > nums[i + k])
    )
