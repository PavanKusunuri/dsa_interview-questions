from heapq import nlargest

def third_max(nums: list[int]) -> int:
    top = nlargest(3, set(nums))
    return top[2] if len(top) == 3 else top[0]
