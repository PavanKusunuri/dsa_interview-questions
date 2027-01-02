from collections import Counter

def alternating_x_o_r(nums: list[int], target1: int, target2: int) -> int:
    MOD = 10**9 + 7
    odd, even = Counter(), Counter({0: 1})
    x = 0
    for v in nums:
        x ^= v
        a, b = even[x ^ target1], odd[x ^ target2]
        odd[x] = (odd[x] + a) % MOD
        even[x] = (even[x] + b) % MOD
    return (a + b) % MOD
