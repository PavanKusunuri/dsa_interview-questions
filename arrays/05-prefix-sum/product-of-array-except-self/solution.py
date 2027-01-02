def product_except_self(nums: list[int]) -> list[int]:
    answer = [1] * len(nums)
    left = 1
    for i, x in enumerate(nums):
        answer[i] = left
        left *= x
    right = 1
    for i in range(len(nums) - 1, -1, -1):
        answer[i] *= right
        right *= nums[i]
    return answer
