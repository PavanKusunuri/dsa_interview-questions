from heapq import nlargest

def dominant_index(nums: list[int]) -> int:
    first, second = nlargest(2, nums)
    return nums.index(first) if first >= 2 * second else -1
