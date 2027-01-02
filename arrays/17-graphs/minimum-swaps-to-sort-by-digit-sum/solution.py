def min_swaps(nums: list[int]) -> int:
    order = sorted(range(len(nums)), key=lambda i: (sum(map(int, str(nums[i]))), nums[i]))
    seen = [False] * len(nums)
    cycles = 0
    for start in range(len(nums)):
        if not seen[start]:
            cycles += 1
            i = start
            while not seen[i]:
                seen[i] = True
                i = order[i]
    return len(nums) - cycles
