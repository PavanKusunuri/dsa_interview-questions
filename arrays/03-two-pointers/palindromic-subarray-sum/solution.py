from itertools import accumulate

def get_sum(nums: list[int]) -> int:
    prefix = [0, *accumulate(nums)]
    padded = [0] * (2 * len(nums) + 1)
    padded[1::2] = nums
    size = len(padded)
    radius = [0] * size
    centre = right = best = 0
    for i in range(size):
        r = min(right - i, radius[2 * centre - i]) if i < right else 0
        while r < i and i + r + 1 < size and padded[i - r - 1] == padded[i + r + 1]:
            r += 1
        radius[i] = r
        if i + r > right:
            centre, right = i, i + r
        start = (i - r) // 2
        best = max(best, prefix[start + r] - prefix[start])
    return best
