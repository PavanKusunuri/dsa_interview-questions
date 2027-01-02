def maximize_xor_and_xor(nums: list[int]) -> int:
    n = len(nums)
    size = 1 << n
    together, odd, either = [0] * size, [0] * size, [0] * size
    for mask in range(1, size):
        low = mask & -mask
        x = nums[low.bit_length() - 1]
        rest = mask ^ low
        together[mask] = together[rest] & x if rest else x
        odd[mask] = odd[rest] ^ x
        either[mask] = either[rest] | x
    best = 0
    for b in range(size):
        rest = size - 1 ^ b
        x = odd[rest]
        base = together[b] + x
        if base + 2 * (either[rest] & ~x) <= best:
            continue
        basis = [0] * 31
        left = rest
        while left:
            low = left & -left
            left ^= low
            v = nums[low.bit_length() - 1] & ~x
            while v:
                high = v.bit_length() - 1
                if not basis[high]:
                    basis[high] = v
                    break
                v ^= basis[high]
        gain = 0
        for v in reversed(basis):
            if gain ^ v > gain:
                gain ^= v
        best = max(best, base + 2 * gain)
    return best
