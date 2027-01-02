from bisect import bisect_right

def min_operations(nums):
    tails = []
    for x in nums:
        i = bisect_right(tails, -x)
        if i == len(tails):
            tails.append(-x)
        else:
            tails[i] = -x
    return len(tails)
