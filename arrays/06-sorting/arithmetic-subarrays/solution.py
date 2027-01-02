from itertools import pairwise

def check_arithmetic_subarrays(nums: list[int], l: list[int], r: list[int]) -> list[bool]:
    def arithmetic(part):
        part.sort()
        return len({b - a for a, b in pairwise(part)}) == 1

    return [arithmetic(nums[a:b + 1]) for a, b in zip(l, r)]
