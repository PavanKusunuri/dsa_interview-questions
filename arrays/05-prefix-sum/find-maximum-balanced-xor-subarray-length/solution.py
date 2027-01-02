def max_balanced_subarray(nums: list[int]) -> int:
    first = {(0, 0): -1}
    x = balance = best = 0
    for i, v in enumerate(nums):
        x ^= v
        balance += 1 if v % 2 else -1
        best = max(best, i - first.setdefault((x, balance), i))
    return best
