def max_product(nums: list[int], k: int, limit: int) -> int:
    offset = sum(nums)
    if abs(k) > offset:
        return -1
    over = limit + 1
    states = {}
    for x in nums:
        grown = dict(states)
        for (parity, product), sums in states.items():
            key = (parity ^ 1, min(product * x, over))
            grown[key] = grown.get(key, 0) | (sums >> x if parity else sums << x)
        first = (1, min(x, over))
        grown[first] = grown.get(first, 0) | 1 << (offset + x)
        states = grown
    return max((p for (_, p), sums in states.items() if p <= limit and sums >> (offset + k) & 1), default=-1)
