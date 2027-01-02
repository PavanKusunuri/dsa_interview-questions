def count_arrangement(n: int) -> int:
    ways = [1] + [0] * ((1 << n) - 1)
    for mask in range(1 << n):
        position = bin(mask).count("1") + 1
        for x in range(1, n + 1):
            bit = 1 << (x - 1)
            if not mask & bit and (x % position == 0 or position % x == 0):
                ways[mask | bit] += ways[mask]
    return ways[-1]
