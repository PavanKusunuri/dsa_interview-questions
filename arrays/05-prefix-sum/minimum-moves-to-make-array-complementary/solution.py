from itertools import accumulate

def min_moves(nums: list[int], limit: int) -> int:
    diff = [0] * (2 * limit + 2)
    for i in range(len(nums) // 2):
        a, b = sorted((nums[i], nums[-1 - i]))
        diff[2] += 2
        diff[a + 1] -= 1
        diff[a + b] -= 1
        diff[a + b + 1] += 1
        diff[b + limit + 1] += 1
    return min(accumulate(diff[2:2 * limit + 1]))
