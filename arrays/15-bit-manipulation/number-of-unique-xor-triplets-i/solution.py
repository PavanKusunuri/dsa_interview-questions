def unique_xor_triplets(nums: list[int]) -> int:
    n = len(nums)
    return n if n < 3 else 1 << n.bit_length()
