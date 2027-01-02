from heapq import nlargest

def max_product(nums: list[int]) -> int:
    a, b = nlargest(2, nums)
    return (a - 1) * (b - 1)
