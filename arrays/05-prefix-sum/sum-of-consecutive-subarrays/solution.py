from itertools import pairwise

def get_sum(nums):
    total = sum(nums)
    for step in (1, -1):
        count = running = 0
        for a, b in pairwise(nums):
            if b - a == step:
                count += 1
                running += a + b * count
                total += running
            else:
                count = running = 0
    return total % (10**9 + 7)
