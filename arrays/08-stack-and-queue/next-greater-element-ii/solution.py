def next_greater_elements(nums: list[int]) -> list[int]:
    n = len(nums)
    result, stack = [-1] * n, []
    for i in range(2 * n):
        while stack and nums[stack[-1]] < nums[i % n]:
            result[stack.pop()] = nums[i % n]
        if i < n:
            stack.append(i)
    return result
