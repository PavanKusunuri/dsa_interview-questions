def valid_subarrays(nums):
    stack = []
    total = 0
    for x in nums:
        while stack and stack[-1] > x:
            stack.pop()
        stack.append(x)
        total += len(stack)
    return total
