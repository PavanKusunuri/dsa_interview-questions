def array_nesting(nums: list[int]) -> int:
    seen = [False] * len(nums)
    best = 0
    for i in range(len(nums)):
        length = 0
        while not seen[i]:
            seen[i] = True
            i, length = nums[i], length + 1
        best = max(best, length)
    return best
