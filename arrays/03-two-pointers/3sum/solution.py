def three_sum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    result = []
    for i, first in enumerate(nums):
        if first > 0:
            break
        if i and first == nums[i - 1]:
            continue
        left, right = i + 1, len(nums) - 1
        while left < right:
            total = first + nums[left] + nums[right]
            if total < 0:
                left += 1
            elif total > 0:
                right -= 1
            else:
                result.append([first, nums[left], nums[right]])
                left, right = left + 1, right - 1
                while left < right and nums[left] == nums[left - 1]:
                    left += 1
    return result
