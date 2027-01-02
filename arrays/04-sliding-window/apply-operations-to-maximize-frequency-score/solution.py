from itertools import accumulate

def max_frequency_score(nums: list[int], k: int) -> int:
    s = sorted(nums)
    prefix = [0, *accumulate(s)]
    left = best = 0
    for right in range(len(s)):
        while True:
            mid = (left + right) // 2
            cost = s[mid] * (mid - left) - (prefix[mid] - prefix[left])
            cost += prefix[right + 1] - prefix[mid + 1] - s[mid] * (right - mid)
            if cost <= k:
                break
            left += 1
        best = max(best, right - left + 1)
    return best
