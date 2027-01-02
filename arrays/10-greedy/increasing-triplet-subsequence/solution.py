from math import inf

def increasing_triplet(nums: list[int]) -> bool:
    first = second = inf
    for x in nums:
        if x <= first:
            first = x
        elif x <= second:
            second = x
        else:
            return True
    return False
