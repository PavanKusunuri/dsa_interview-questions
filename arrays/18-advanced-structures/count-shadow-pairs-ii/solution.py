from bisect import bisect_left, bisect_right, insort
from math import inf

def shadow_pairs(nums: list[int]) -> int:
    def solve(low, high):
        if high - low < 2:
            return 0
        mid = (low + high) // 2
        total = solve(low, mid) + solve(mid, high)
        seen, starts, ends = [], [], []
        for v in reversed(nums[low:mid]):
            i = bisect_right(seen, v)
            starts.append((seen[i] if i < len(seen) else inf, v))
            insort(seen, v)
        seen = []
        for v in nums[mid:high]:
            i = bisect_left(seen, v)
            ends.append((v, seen[i - 1] if i else -inf))
            insort(seen, v)
        starts.sort(reverse=True)
        ends.sort(reverse=True)
        active, used = [], 0
        for v, floor in ends:
            while used < len(starts) and starts[used][0] >= v:
                insort(active, starts[used][1])
                used += 1
            total += bisect_left(active, v) - bisect_left(active, floor)
        return total

    return solve(0, len(nums))
