from heapq import nlargest

def max_product(nums: list[int]) -> int:
    a, b = nlargest(2, map(abs, nums))
    return a * b * 10**5
