def valid_subarray_size(nums: list[int], threshold: int) -> int:
    stack = []
    for i in range(len(nums) + 1):
        x = nums[i] if i < len(nums) else 0
        while stack and nums[stack[-1]] >= x:
            value = nums[stack.pop()]
            width = i - (stack[-1] + 1 if stack else 0)
            if value * width > threshold:
                return width
        stack.append(i)
    return -1
