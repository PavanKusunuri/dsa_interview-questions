from math import inf

def max_value(nums: list[int]) -> int:
    prefix = 0
    best = [-inf, -inf]
    gain = 0
    for r, x in enumerate(nums):
        signed = -x if r % 2 else x
        before, prefix = prefix, prefix + signed
        gain = max(gain, 2 * (best[r % 2] - prefix))
        best[r % 2] = max(best[r % 2], prefix)
        best[1 - r % 2] = max(best[1 - r % 2], before)
    return prefix + gain
