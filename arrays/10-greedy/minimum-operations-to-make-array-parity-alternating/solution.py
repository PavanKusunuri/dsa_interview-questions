from math import inf

def make_parity_alternating(nums: list[int]) -> list[int]:
    n = len(nums)
    if n == 1:
        return [0, 0]
    low, high = min(nums), max(nums)

    def solve(start):
        changes = 0
        bottom, top = inf, -inf
        for i, x in enumerate(nums):
            if (x + i + start) % 2:
                changes += 1
                x += 1 if x == low else -1 if x == high else 0
                if low < nums[i] < high:
                    continue
            bottom, top = min(bottom, x), max(top, x)
        spread = top - bottom
        return [changes, max(spread, 1)]

    return min(solve(0), solve(1))
