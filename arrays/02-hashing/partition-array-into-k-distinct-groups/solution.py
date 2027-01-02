from collections import Counter

def partition_array(nums: list[int], k: int) -> bool:
    return len(nums) % k == 0 and max(Counter(nums).values()) <= len(nums) // k
