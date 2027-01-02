from math import inf

def maximum_jumps(nums: list[int], target: int) -> int:
    best = [0] + [-inf] * (len(nums) - 1)
    for j in range(1, len(nums)):
        for i in range(j):
            if abs(nums[j] - nums[i]) <= target:
                best[j] = max(best[j], best[i] + 1)
    return best[-1] if best[-1] > 0 else -1
