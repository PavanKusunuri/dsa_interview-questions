from collections import Counter

def count_quadruplets(nums: list[int]) -> int:
    n = len(nums)
    differences = Counter()
    total = 0
    for b in range(n - 3, 0, -1):
        c = b + 1
        for d in range(c + 1, n):
            differences[nums[d] - nums[c]] += 1
        total += sum(differences[nums[a] + nums[b]] for a in range(b))
    return total
