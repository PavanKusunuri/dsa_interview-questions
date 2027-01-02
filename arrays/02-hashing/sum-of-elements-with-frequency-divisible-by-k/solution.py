from collections import Counter

def sum_divisible_by_k(nums: list[int], k: int) -> int:
    return sum(x * c for x, c in Counter(nums).items() if c % k == 0)
