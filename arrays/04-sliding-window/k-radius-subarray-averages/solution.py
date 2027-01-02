def get_averages(nums: list[int], k: int) -> list[int]:
    n, width = len(nums), 2 * k + 1
    result = [-1] * n
    if width > n:
        return result
    window = sum(nums[:width])
    for i in range(k, n - k):
        result[i] = window // width
        if i + k + 1 < n:
            window += nums[i + k + 1] - nums[i - k]
    return result
