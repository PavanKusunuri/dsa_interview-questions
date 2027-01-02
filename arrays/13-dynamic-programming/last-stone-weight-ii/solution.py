def last_stone_weight_i_i(stones: list[int]) -> int:
    total = sum(stones)
    reach = 1
    for s in stones:
        reach |= reach << s
    return min(total - 2 * t for t in range(total // 2 + 1) if reach >> t & 1)
