def find_closest_number(nums: list[int]) -> int:
    return min(nums, key=lambda x: (abs(x), -x))
