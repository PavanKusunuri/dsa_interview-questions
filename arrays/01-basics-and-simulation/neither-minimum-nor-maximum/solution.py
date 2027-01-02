def find_non_min_or_max(nums: list[int]) -> int:
    return sorted(nums[:3])[1] if len(nums) > 2 else -1
