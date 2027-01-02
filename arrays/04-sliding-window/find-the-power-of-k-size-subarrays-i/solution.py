def results_array(nums: list[int], k: int) -> list[int]:
    result, run = [], 0
    for i, x in enumerate(nums):
        run = run + 1 if i and x == nums[i - 1] + 1 else 1
        if i >= k - 1:
            result.append(x if run >= k else -1)
    return result
