from itertools import accumulate

def is_zero_array(nums: list[int], queries: list[list[int]]) -> bool:
    difference = [0] * (len(nums) + 1)
    for left, right in queries:
        difference[left] += 1
        difference[right + 1] -= 1
    return all(x <= cover for x, cover in zip(nums, accumulate(difference)))
