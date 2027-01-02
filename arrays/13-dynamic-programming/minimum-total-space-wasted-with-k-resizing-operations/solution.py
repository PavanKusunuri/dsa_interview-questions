from math import inf

def min_space_wasted_k_resizing(nums: list[int], k: int) -> int:
    n = len(nums)
    best = [0] + [inf] * n
    for _ in range(k + 1):
        current = [0] + [inf] * n
        for end in range(1, n + 1):
            top = total = 0
            for start in range(end - 1, -1, -1):
                top = max(top, nums[start])
                total += nums[start]
                value = best[start] + top * (end - start) - total
                if value < current[end]:
                    current[end] = value
        best = current
    return best[n]
