def find_max_k(nums: list[int]) -> int:
    have = set(nums)
    return max((x for x in have if x > 0 and -x in have), default=-1)
