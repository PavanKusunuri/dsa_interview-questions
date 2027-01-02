def sort_by_reflection(nums: list[int]) -> list[int]:
    return sorted(nums, key=lambda x: (int(bin(x)[:1:-1], 2), x))
