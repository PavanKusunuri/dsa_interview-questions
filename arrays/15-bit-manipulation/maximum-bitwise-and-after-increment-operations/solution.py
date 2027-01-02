def maximum_a_n_d(nums: list[int], k: int, m: int) -> int:
    best = 0
    for bit in range(30, -1, -1):
        want = best | 1 << bit
        costs = []
        for x in nums:
            missing = want & ~x
            if missing:
                h = missing.bit_length() - 1
                costs.append((((x >> h | 1) << h) | want & (1 << h) - 1) - x)
            else:
                costs.append(0)
        costs.sort()
        if sum(costs[:m]) <= k:
            best = want
    return best
