from itertools import accumulate

def get_maximum_xor(nums: list[int], maximum_bit: int) -> list[int]:
    mask = (1 << maximum_bit) - 1
    return [x ^ mask for x in accumulate(nums, lambda a, b: a ^ b)][::-1]
