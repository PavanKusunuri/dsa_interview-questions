def largest_sum_after_k_negations(nums: list[int], k: int) -> int:
    s = sorted(nums)
    for i, x in enumerate(s):
        if x < 0 and k:
            s[i], k = -x, k - 1
    return sum(s) - (2 * min(s) if k % 2 else 0)
