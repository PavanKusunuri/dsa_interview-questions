def centered_subarrays(nums: list[int]) -> int:
    count = 0
    for i in range(len(nums)):
        seen = set()
        total = 0
        for x in nums[i:]:
            seen.add(x)
            total += x
            count += total in seen
    return count
