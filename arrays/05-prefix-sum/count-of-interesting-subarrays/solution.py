from collections import Counter

def count_interesting_subarrays(nums: list[int], modulo: int, k: int) -> int:
    seen = Counter([0])
    prefix = total = 0
    for x in nums:
        prefix = (prefix + (x % modulo == k)) % modulo
        total += seen[(prefix - k) % modulo]
        seen[prefix] += 1
    return total
