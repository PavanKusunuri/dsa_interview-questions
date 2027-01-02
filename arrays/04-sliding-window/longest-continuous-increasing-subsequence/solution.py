from math import inf

def find_length_of_lcis(nums: list[int]) -> int:
    best = run = 0
    previous = -inf
    for x in nums:
        run = run + 1 if x > previous else 1
        previous = x
        best = max(best, run)
    return best
