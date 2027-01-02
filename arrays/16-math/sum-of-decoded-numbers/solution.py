def sum_decoded(nums: list[int]) -> int:
    MOD = 10**9 + 7
    total = 0
    for value in nums:
        digits = str(value // 10)
        width = value % 10
        total += pow(int(digits[:width]), int(digits[width:]), MOD)
    return total % MOD
