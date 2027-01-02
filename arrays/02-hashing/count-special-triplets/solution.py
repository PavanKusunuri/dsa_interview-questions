from collections import Counter

def special_triplets(nums: list[int]) -> int:
    right = Counter(nums)
    left = Counter()
    total = 0
    for x in nums:
        right[x] -= 1
        total += left[2 * x] * right[2 * x]
        left[x] += 1
    return total % (10**9 + 7)
