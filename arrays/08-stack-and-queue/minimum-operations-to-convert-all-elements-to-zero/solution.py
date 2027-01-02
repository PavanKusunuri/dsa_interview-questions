def min_operations(nums: list[int]) -> int:
    stack = []
    operations = 0
    for x in nums:
        while stack and stack[-1] > x:
            stack.pop()
        if x and (not stack or stack[-1] < x):
            stack.append(x)
            operations += 1
    return operations
