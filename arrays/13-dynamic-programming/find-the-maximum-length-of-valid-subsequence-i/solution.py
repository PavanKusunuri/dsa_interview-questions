def maximum_length(nums: list[int]) -> int:
    odd = sum(x % 2 for x in nums)
    alternating, want = 0, nums[0] % 2
    for x in nums:
        if x % 2 == want:
            alternating += 1
            want ^= 1
    return max(odd, len(nums) - odd, alternating)
