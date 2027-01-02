def smallest_balanced_index(nums: list[int]) -> int:
    left = sum(nums)
    product = 1
    best = -1
    for i in range(len(nums) - 1, -1, -1):
        left -= nums[i]
        if left == product:
            best = i
        product *= nums[i]
        if product > 10**14:
            break
    return best
