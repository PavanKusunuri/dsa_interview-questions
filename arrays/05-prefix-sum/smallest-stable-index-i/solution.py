def first_stable_index(nums: list[int], k: int) -> int:
    return next((i for i in range(len(nums)) if max(nums[:i + 1]) - min(nums[i:]) <= k), -1)
