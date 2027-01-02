def sum_of_power(nums: list[int], k: int) -> int:
    ways = [1] + [0] * k
    for x in nums:
        for s in range(k, -1, -1):
            ways[s] = (2 * ways[s] + (ways[s - x] if s >= x else 0)) % (10**9 + 7)
    return ways[k]
