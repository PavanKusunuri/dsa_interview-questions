from math import inf

def minimum_x_o_r_sum(nums1: list[int], nums2: list[int]) -> int:
    n = len(nums1)
    best = [0] + [inf] * ((1 << n) - 1)
    for mask in range(1 << n):
        i = bin(mask).count("1")
        for j in range(n):
            if not mask >> j & 1:
                value = best[mask] + (nums1[i] ^ nums2[j])
                if value < best[mask | 1 << j]:
                    best[mask | 1 << j] = value
    return best[-1]
