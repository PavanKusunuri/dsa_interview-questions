from itertools import accumulate

def kth_remaining_integer(nums: list[int], queries: list[list[int]]) -> list[int]:
    evens = [x for x in nums if x % 2 == 0]
    count = [0, *accumulate(int(x % 2 == 0) for x in nums)]
    result = []
    for left, right, k in queries:
        first, last = count[left], count[right + 1]
        low, high = first, last
        while low < high:
            mid = (low + high) // 2
            if evens[mid] // 2 - (mid - first + 1) < k:
                low = mid + 1
            else:
                high = mid
        result.append(2 * (k + low - first))
    return result
