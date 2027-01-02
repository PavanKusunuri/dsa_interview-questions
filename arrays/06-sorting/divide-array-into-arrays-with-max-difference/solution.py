def divide_array(nums: list[int], k: int) -> list[list[int]]:
    s = sorted(nums)
    groups = [s[i:i + 3] for i in range(0, len(s), 3)]
    return groups if all(g[2] - g[0] <= k for g in groups) else []
