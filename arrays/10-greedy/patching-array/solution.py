def min_patches(nums: list[int], n: int) -> int:
    reach, i, patches = 1, 0, 0
    while reach <= n:
        if i < len(nums) and nums[i] <= reach:
            reach += nums[i]
            i += 1
        else:
            reach *= 2
            patches += 1
    return patches
