from math import gcd, inf

def max_g_c_d_score(nums: list[int], k: int) -> int:
    twos = [(x & -x).bit_length() for x in nums]
    best = 0
    for i in range(len(nums)):
        g, fewest, count = 0, inf, 0
        for j in range(i, len(nums)):
            g = gcd(g, nums[j])
            if twos[j] < fewest:
                fewest, count = twos[j], 1
            elif twos[j] == fewest:
                count += 1
            score = g * (j - i + 1) * (2 if count <= k else 1)
            if score > best:
                best = score
    return best
