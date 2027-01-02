from functools import cache

def find_permutation(nums: list[int]) -> list[int]:
    n = len(nums)

    @cache
    def rest(mask, last):
        if mask == (1 << n) - 1:
            return abs(last - nums[0])
        return min(abs(last - nums[j]) + rest(mask | 1 << j, j) for j in range(1, n) if not mask >> j & 1)

    result, mask = [0], 1
    while len(result) < n:
        last = result[-1]
        for j in range(1, n):
            if not mask >> j & 1 and abs(last - nums[j]) + rest(mask | 1 << j, j) == rest(mask, last):
                result.append(j)
                mask |= 1 << j
                break
    return result
