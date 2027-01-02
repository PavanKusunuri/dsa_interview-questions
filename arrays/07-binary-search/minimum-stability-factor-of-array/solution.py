from math import gcd

def min_stable(nums: list[int], maxC: int) -> int:
    first = []
    ending = []
    for i, x in enumerate(nums):
        grown = [(x, i)] if x > 1 else []
        for g, start in ending:
            g = gcd(g, x)
            if g > 1:
                if grown and grown[-1][0] == g:
                    grown[-1] = (g, min(grown[-1][1], start))
                else:
                    grown.append((g, start))
        ending = grown
        first.append(min((s for _, s in ending), default=i + 1))

    def changes(length):
        used, last = 0, -1
        for i, start in enumerate(first):
            if i - max(start, last + 1) + 1 > length:
                used += 1
                last = i
        return used

    low, high = 0, len(nums)
    while low < high:
        mid = (low + high) // 2
        if changes(mid) <= maxC:
            high = mid
        else:
            low = mid + 1
    return low
