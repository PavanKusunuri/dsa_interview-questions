def find_final_value(nums: list[int], original: int) -> int:
    seen = set(nums)
    while original in seen:
        original *= 2
    return original
