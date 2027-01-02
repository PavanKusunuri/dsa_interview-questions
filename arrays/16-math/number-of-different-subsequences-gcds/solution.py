from math import gcd

def count_different_subsequence_g_c_ds(nums: list[int]) -> int:
    present = set(nums)
    top = max(nums)
    count = 0
    for g in range(1, top + 1):
        common = 0
        for multiple in range(g, top + 1, g):
            if multiple in present:
                common = gcd(common, multiple)
                if common == g:
                    count += 1
                    break
    return count
