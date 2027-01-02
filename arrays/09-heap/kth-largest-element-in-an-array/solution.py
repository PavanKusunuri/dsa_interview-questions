from heapq import nlargest

def find_kth_largest(nums: list[int], k: int) -> int:
    return nlargest(k, nums)[-1]
