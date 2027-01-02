from bisect import bisect_left

def length_of_l_i_s(nums: list[int]) -> int:
    tails = []
    for x in nums:
        i = bisect_left(tails, x)
        tails[i:i + 1] = [x]
    return len(tails)
