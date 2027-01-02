def num_subarray_product_less_than_k(nums: list[int], k: int) -> int:
    product_, left, total = 1, 0, 0
    for right, x in enumerate(nums):
        product_ *= x
        while product_ >= k and left <= right:
            product_ //= nums[left]
            left += 1
        total += right - left + 1
    return total
