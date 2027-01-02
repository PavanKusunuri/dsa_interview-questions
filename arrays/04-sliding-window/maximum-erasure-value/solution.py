def maximum_unique_subarray(nums: list[int]) -> int:
    inside = set()
    left = total = best = 0
    for x in nums:
        while x in inside:
            inside.remove(nums[left])
            total -= nums[left]
            left += 1
        inside.add(x)
        total += x
        best = max(best, total)
    return best
