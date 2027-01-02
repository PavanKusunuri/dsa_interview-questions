def sort_array(nums: list[int]) -> list[int]:
    def sift(i, size):
        while 2 * i + 1 < size:
            child = 2 * i + 1
            if child + 1 < size and nums[child + 1] > nums[child]:
                child += 1
            if nums[i] >= nums[child]:
                return
            nums[i], nums[child] = nums[child], nums[i]
            i = child

    n = len(nums)
    for i in range(n // 2 - 1, -1, -1):
        sift(i, n)
    for end in range(n - 1, 0, -1):
        nums[0], nums[end] = nums[end], nums[0]
        sift(0, end)
    return nums
