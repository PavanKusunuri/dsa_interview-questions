from itertools import accumulate

def max_sum_min_product(nums: list[int]) -> int:
    prefix = [0, *accumulate(nums)]
    stack, best = [], 0
    for i, x in enumerate(nums + [0]):
        while stack and nums[stack[-1]] >= x:
            low = nums[stack.pop()]
            left = stack[-1] + 1 if stack else 0
            best = max(best, low * (prefix[i] - prefix[left]))
        stack.append(i)
    return best % (10**9 + 7)
