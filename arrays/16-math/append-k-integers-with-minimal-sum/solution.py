def minimal_k_sum(nums: list[int], k: int) -> int:
    total = previous = 0
    for x in sorted(set(nums)):
        take = min(k, x - previous - 1)
        total += take * (2 * previous + take + 1) // 2
        k -= take
        previous = x
        if not k:
            return total
    return total + k * (2 * previous + k + 1) // 2
