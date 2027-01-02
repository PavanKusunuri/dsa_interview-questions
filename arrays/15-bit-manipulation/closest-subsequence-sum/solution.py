from math import inf

def min_abs_difference(nums: list[int], goal: int) -> int:
    def sums(values):
        result = {0}
        for v in values:
            result |= {s + v for s in result}
        return sorted(result)

    left, right = sums(nums[::2]), sums(nums[1::2])
    best, j = inf, len(right) - 1
    for a in left:
        while j >= 0:
            best = min(best, abs(a + right[j] - goal))
            if a + right[j] <= goal:
                break
            j -= 1
        j = max(j, 0)
    return best
