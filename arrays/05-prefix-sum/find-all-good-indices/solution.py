def good_indices(nums: list[int], k: int) -> list[int]:
    n = len(nums)
    after = [1] * n
    for i in range(n - 2, -1, -1):
        if nums[i] <= nums[i + 1]:
            after[i] = after[i + 1] + 1
    before, result = 1, []
    for i in range(1, n - k):
        if i >= k and before >= k and after[i + 1] >= k:
            result.append(i)
        before = before + 1 if nums[i] <= nums[i - 1] else 1
    return result
