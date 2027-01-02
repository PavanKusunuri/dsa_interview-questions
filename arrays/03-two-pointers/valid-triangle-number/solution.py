def triangle_number(nums: list[int]) -> int:
    nums.sort()
    total = 0
    for k in range(len(nums) - 1, 1, -1):
        left, right = 0, k - 1
        while left < right:
            if nums[left] + nums[right] > nums[k]:
                total += right - left
                right -= 1
            else:
                left += 1
    return total
