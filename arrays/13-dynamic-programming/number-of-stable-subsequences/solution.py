def count_stable_subsequences(nums: list[int]) -> int:
    MOD = 10**9 + 7
    one, two = [0, 0], [0, 0]
    for x in nums:
        p = x % 2
        new_one = 1 + one[1 - p] + two[1 - p]
        two[p] = (two[p] + one[p]) % MOD
        one[p] = (one[p] + new_one) % MOD
    return sum(one + two) % MOD
