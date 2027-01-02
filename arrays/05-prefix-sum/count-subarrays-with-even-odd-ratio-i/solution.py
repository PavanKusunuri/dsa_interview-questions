from bisect import bisect_left, insort

def count_ratio_subarrays(nums: list[int], a: int, b: int) -> int:
    seen = [0]
    balance = total = 0
    for x in nums:
        balance += -a if x % 2 else b
        total += len(seen) - bisect_left(seen, balance)
        insort(seen, balance)
    return total
