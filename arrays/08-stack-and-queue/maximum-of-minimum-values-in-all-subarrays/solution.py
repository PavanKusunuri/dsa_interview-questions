from math import inf

def find_maximums(nums):
    n = len(nums)
    result = [0] * n
    stack = []
    for i in range(n + 1):
        x = nums[i] if i < n else -inf
        while stack and nums[stack[-1]] >= x:
            j = stack.pop()
            width = i - (stack[-1] if stack else -1) - 1
            result[width - 1] = max(result[width - 1], nums[j])
        stack.append(i)
    for i in range(n - 2, -1, -1):
        result[i] = max(result[i], result[i + 1])
    return result
