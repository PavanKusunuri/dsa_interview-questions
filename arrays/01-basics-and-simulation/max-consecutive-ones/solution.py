def find_max_consecutive_ones(nums: list[int]) -> int:
    best = run = 0
    for x in nums:
        run = run + 1 if x else 0
        best = max(best, run)
    return best
