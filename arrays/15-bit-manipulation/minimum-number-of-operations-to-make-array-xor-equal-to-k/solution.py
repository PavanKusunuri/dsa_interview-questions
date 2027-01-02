from functools import reduce

def min_operations(nums: list[int], k: int) -> int:
    return bin(reduce(lambda a, b: a ^ b, nums, k)).count("1")
