from functools import reduce

def xor_game(nums: list[int]) -> bool:
    return reduce(lambda a, b: a ^ b, nums) == 0 or len(nums) % 2 == 0
