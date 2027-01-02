def max_value(nums1: list[int], nums0: list[int]) -> int:
    MOD = 10**9 + 7
    order = sorted(zip(nums1, nums0), key=lambda s: (s[1] > 0, -s[0], s[1]))
    result = 0
    for ones, zeros in order:
        power = pow(2, ones, MOD)
        result = (result * power + power - 1) * pow(2, zeros, MOD) % MOD
    return result
