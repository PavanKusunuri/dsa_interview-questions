def num_of_subarrays(arr: list[int]) -> int:
    count, parity, total = [1, 0], 0, 0
    for x in arr:
        parity ^= x & 1
        total += count[parity ^ 1]
        count[parity] += 1
    return total % (10**9 + 7)
