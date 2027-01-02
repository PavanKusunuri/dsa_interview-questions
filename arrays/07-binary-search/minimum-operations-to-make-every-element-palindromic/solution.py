from bisect import bisect_left

def min_operations(nums: list[int]) -> int:
    found = set()
    for half in range(1, 100000):
        s = str(half)
        found.add(int(s + s[-2::-1]))
        found.add(int(s + s[::-1]))
    parity = [sorted(p for p in found if p % 2 == r) for r in (0, 1)]
    total = 0
    for x in nums:
        options = parity[x % 2]
        i = bisect_left(options, x)
        total += min(abs(p - x) for p in options[max(i - 1, 0):i + 1]) // 2
    return total
