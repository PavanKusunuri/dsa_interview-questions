from itertools import accumulate

def ways_to_split(nums: list[int]) -> int:
    p = list(accumulate(nums))
    n, total = len(p), p[-1]
    low = high = count = 0
    for i in range(n - 2):
        low = max(low, i + 1)
        while low < n - 1 and p[low] < 2 * p[i]:
            low += 1
        high = max(high, low)
        while high < n - 1 and p[high] - p[i] <= total - p[high]:
            high += 1
        count += high - low
    return count % (10**9 + 7)
