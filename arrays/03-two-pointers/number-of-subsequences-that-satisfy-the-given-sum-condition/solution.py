def num_subseq(nums: list[int], target: int) -> int:
    MOD = 10**9 + 7
    s = sorted(nums)
    powers = [1] * len(s)
    for i in range(1, len(s)):
        powers[i] = powers[i - 1] * 2 % MOD
    total, i, j = 0, 0, len(s) - 1
    while i <= j:
        if s[i] + s[j] > target:
            j -= 1
        else:
            total += powers[j - i]
            i += 1
    return total % MOD
