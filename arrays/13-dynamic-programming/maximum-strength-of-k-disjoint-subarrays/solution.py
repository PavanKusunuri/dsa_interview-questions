from math import inf

def maximum_strength(nums: list[int], k: int) -> int:
    inside = [-inf] * (k + 1)
    outside = [0] + [-inf] * k
    weight = [0] + [(k - j + 1) * (1 if j % 2 else -1) for j in range(1, k + 1)]
    for x in nums:
        for j in range(k, 0, -1):
            inside[j] = max(inside[j], outside[j - 1]) + weight[j] * x
            outside[j] = max(outside[j], inside[j])
    return outside[k]
