from math import inf

def maximum_length_of_ranges(nums):
    result = [0] * len(nums)
    stack = []
    for i in range(len(nums) + 1):
        x = nums[i] if i < len(nums) else inf
        while stack and nums[stack[-1]] < x:
            j = stack.pop()
            result[j] = i - (stack[-1] if stack else -1) - 1
        stack.append(i)
    return result
