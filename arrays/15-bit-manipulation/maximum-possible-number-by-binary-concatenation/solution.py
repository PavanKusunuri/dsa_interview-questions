from itertools import permutations

def max_good_number(nums: list[int]) -> int:
    return max(int("".join(f"{x:b}" for x in order), 2) for order in permutations(nums))
