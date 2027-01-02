from math import inf

def length_of_longest_subsequence(nums: list[int], target: int) -> int:
    best = [0] + [-inf] * target
    for x in nums:
        for s in range(target, x - 1, -1):
            best[s] = max(best[s], best[s - x] + 1)
    return best[target] if best[target] > 0 else -1
