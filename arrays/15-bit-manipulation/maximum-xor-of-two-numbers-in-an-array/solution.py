def find_maximum_x_o_r(nums: list[int]) -> int:
    best = 0
    for bit in range(30, -1, -1):
        prefixes = {x >> bit for x in nums}
        best <<= 1
        candidate = best | 1
        if any(candidate ^ p in prefixes for p in prefixes):
            best = candidate
    return best
