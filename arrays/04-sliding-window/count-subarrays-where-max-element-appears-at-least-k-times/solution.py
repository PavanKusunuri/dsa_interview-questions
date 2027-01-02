def count_subarrays(nums: list[int], k: int) -> int:
    top = max(nums)
    left = count = total = 0
    for x in nums:
        count += x == top
        while count >= k:
            count -= nums[left] == top
            left += 1
        total += left
    return total
