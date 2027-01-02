from itertools import groupby

def can_sort_array(nums: list[int]) -> bool:
    done = 0
    for _, block in groupby(nums, key=lambda x: bin(x).count("1")):
        values = list(block)
        if min(values) < done:
            return False
        done = max(values)
    return True
