def max_total_value(nums: list[int], k: int) -> int:
    return (max(nums) - min(nums)) * k
