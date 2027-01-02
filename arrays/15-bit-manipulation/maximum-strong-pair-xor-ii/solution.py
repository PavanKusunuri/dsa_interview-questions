def maximum_strong_pair_xor(nums: list[int]) -> int:
    ordered = sorted(nums)
    best = 0
    for bit in range(19, -1, -1):
        wanted = (best >> bit) | 1
        latest = {}
        for y in ordered:
            latest[y >> bit] = y
            x = latest.get((y >> bit) ^ wanted)
            if x is not None and 2 * x >= y:
                best |= 1 << bit
                break
    return best
