from bisect import bisect_left

def shadow_pairs(nums: list[int]) -> int:
    stack = []
    total = 0
    for x in nums:
        while stack and stack[-1] > x:
            stack.pop()
        total += bisect_left(stack, x)
        stack.append(x)
    return total
