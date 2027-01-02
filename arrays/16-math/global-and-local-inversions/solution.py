def is_ideal_permutation(nums: list[int]) -> bool:
    return all(abs(x - i) <= 1 for i, x in enumerate(nums))
