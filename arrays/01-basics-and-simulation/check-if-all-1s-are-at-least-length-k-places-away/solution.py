from math import inf

def k_length_apart(nums: list[int], k: int) -> bool:
    last = -inf
    for i, x in enumerate(nums):
        if x:
            if i - last - 1 < k:
                return False
            last = i
    return True
