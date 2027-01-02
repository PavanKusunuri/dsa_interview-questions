from math import inf

def find132pattern(nums: list[int]) -> bool:
    stack, third = [], -inf
    for x in reversed(nums):
        if x < third:
            return True
        while stack and stack[-1] < x:
            third = stack.pop()
        stack.append(x)
    return False
