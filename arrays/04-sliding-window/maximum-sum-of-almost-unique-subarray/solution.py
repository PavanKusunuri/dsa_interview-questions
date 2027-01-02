from collections import Counter

def max_sum(nums: list[int], m: int, k: int) -> int:
    window = Counter()
    total = best = 0
    for i, x in enumerate(nums):
        window[x] += 1
        total += x
        if i >= k:
            old = nums[i - k]
            total -= old
            window[old] -= 1
            if not window[old]:
                del window[old]
        if i >= k - 1 and len(window) >= m:
            best = max(best, total)
    return best
