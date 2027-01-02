def sum_subseq_widths(nums: list[int]) -> int:
    MOD = 10**9 + 7
    s = sorted(nums)
    total, power = 0, 1
    for i, x in enumerate(s):
        total = (total + (x - s[-1 - i]) * power) % MOD
        power = power * 2 % MOD
    return total
