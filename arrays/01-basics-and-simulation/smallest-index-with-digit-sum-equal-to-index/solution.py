def smallest_index(nums: list[int]) -> int:
    return next((i for i, x in enumerate(nums) if sum(map(int, str(x))) == i), -1)
