def sum_of_power(nums: list[int]) -> int:
    MOD = 10**9 + 7
    total = minimums = 0
    for x in sorted(nums):
        total = (total + x * x * (x + minimums)) % MOD
        minimums = (2 * minimums + x) % MOD
    return total
