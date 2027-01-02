def result_array(nums: list[int]) -> list[int]:
    first, second = [nums[0]], [nums[1]]
    for x in nums[2:]:
        (first if first[-1] > second[-1] else second).append(x)
    return first + second
