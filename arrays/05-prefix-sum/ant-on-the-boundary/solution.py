from itertools import accumulate

def return_to_boundary_count(nums: list[int]) -> int:
    return sum(p == 0 for p in accumulate(nums))
