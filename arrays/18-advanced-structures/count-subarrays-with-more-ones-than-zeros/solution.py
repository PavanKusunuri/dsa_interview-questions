from collections import Counter

def subarrays_with_more_ones_than_zeros(nums):
    seen = Counter({0: 1})
    prefix = smaller = total = 0
    for x in nums:
        if x:
            smaller += seen[prefix]
            prefix += 1
        else:
            prefix -= 1
            smaller -= seen[prefix]
        total += smaller
        seen[prefix] += 1
    return total % (10**9 + 7)
