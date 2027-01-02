def max_sum(nums: list[int], k: int) -> int:
    count = [0] * 31
    for x in nums:
        for bit in range(31):
            count[bit] += x >> bit & 1
    total = 0
    for _ in range(k):
        value = 0
        for bit in range(31):
            if count[bit]:
                count[bit] -= 1
                value |= 1 << bit
        total += value * value
    return total % (10**9 + 7)
