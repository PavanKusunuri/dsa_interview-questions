from functools import reduce

def sort_permutation(nums: list[int]) -> int:
    wrong = [x for i, x in enumerate(nums) if x != i]
    return reduce(lambda a, b: a & b, wrong) if wrong else 0
