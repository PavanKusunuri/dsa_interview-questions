def min_k_bit_flips(nums: list[int], k: int) -> int:
    n = len(nums)
    started = [0] * n
    active = flips = 0
    for i, bit in enumerate(nums):
        if i >= k:
            active -= started[i - k]
        if (bit + active) % 2 == 0:
            if i + k > n:
                return -1
            started[i] = 1
            active += 1
            flips += 1
    return flips
