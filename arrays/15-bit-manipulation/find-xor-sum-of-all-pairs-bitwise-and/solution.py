from functools import reduce

def get_xor_sum(arr1: list[int], arr2: list[int]) -> int:
    return reduce(lambda a, b: a ^ b, arr1) & reduce(lambda a, b: a ^ b, arr2)
