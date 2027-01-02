def rob(nums: list[int]) -> int:
    two_back = one_back = 0
    for x in nums:
        two_back, one_back = one_back, max(one_back, two_back + x)
    return one_back
