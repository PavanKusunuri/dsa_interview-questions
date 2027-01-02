from itertools import pairwise

def can_be_increasing(nums: list[int]) -> bool:
    def rising(a):
        return all(x < y for x, y in pairwise(a))

    for i in range(1, len(nums)):
        if nums[i] <= nums[i - 1]:
            return rising(nums[:i] + nums[i + 1:]) or rising(nums[:i - 1] + nums[i:])
    return True
