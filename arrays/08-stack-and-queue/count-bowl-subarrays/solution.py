def bowl_subarrays(nums: list[int]) -> int:
    stack = []
    count = 0
    for r, x in enumerate(nums):
        while stack and nums[stack[-1]] < x:
            count += r - stack.pop() >= 2
        if stack:
            count += r - stack[-1] >= 2
        stack.append(r)
    return count
