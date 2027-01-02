def ways_to_make_fair(nums: list[int]) -> int:
    left = [0, 0]
    right = [sum(nums[::2]), sum(nums[1::2])]
    count = 0
    for i, x in enumerate(nums):
        right[i % 2] -= x
        count += left[0] + right[1] == left[1] + right[0]
        left[i % 2] += x
    return count
