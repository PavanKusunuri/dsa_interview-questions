from collections import Counter

def count_majority_subarrays(nums: list[int], target: int) -> int:
    seen = Counter({0: 1})
    balance = smaller = total = 0
    for x in nums:
        if x == target:
            smaller += seen[balance]
            balance += 1
        else:
            balance -= 1
            smaller -= seen[balance]
        seen[balance] += 1
        total += smaller
    return total
