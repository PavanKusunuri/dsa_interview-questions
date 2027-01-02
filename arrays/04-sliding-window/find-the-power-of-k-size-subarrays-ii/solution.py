def results_array(nums: list[int], k: int) -> list[int]:
    broken = -1
    result = []
    for i, x in enumerate(nums):
        if i and x != nums[i - 1] + 1:
            broken = i
        if i >= k - 1:
            result.append(x if broken <= i - k + 1 else -1)
    return result
