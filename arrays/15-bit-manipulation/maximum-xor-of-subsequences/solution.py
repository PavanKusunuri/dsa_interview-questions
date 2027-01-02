def max_xor_subsequences(nums: list[int]) -> int:
    basis = [0] * 31
    for x in nums:
        while x:
            high = x.bit_length() - 1
            if not basis[high]:
                basis[high] = x
                break
            x ^= basis[high]
    best = 0
    for v in reversed(basis):
        best = max(best, best ^ v)
    return best
