def sum_counts(nums: list[int]) -> int:
    total = 0
    for i in range(len(nums)):
        seen = set()
        for x in nums[i:]:
            seen.add(x)
            total += len(seen) ** 2
    return total
