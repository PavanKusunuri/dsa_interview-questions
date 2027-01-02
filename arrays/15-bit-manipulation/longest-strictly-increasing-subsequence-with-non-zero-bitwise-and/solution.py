from bisect import bisect_left

def longest_subsequence(nums: list[int]) -> int:
    best = 0
    for bit in range(30):
        tails = []
        for x in nums:
            if x >> bit & 1:
                i = bisect_left(tails, x)
                tails[i:i + 1] = [x]
        best = max(best, len(tails))
    return best
