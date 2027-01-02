from math import isqrt

def diagonal_prime(nums: list[list[int]]) -> int:
    n, best = len(nums), 0
    for i in range(n):
        for x in (nums[i][i], nums[i][n - 1 - i]):
            if x > best and x > 1 and all(x % d for d in range(2, isqrt(x) + 1)):
                best = x
    return best
