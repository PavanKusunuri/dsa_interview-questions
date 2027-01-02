def min_zero_array(nums: list[int], queries: list[list[int]]) -> int:
    reach = [1] * len(nums)
    waiting = {i for i, x in enumerate(nums) if x}
    if not waiting:
        return 0
    for used, (left, right, value) in enumerate(queries, 1):
        for i in range(left, right + 1):
            if i in waiting:
                reach[i] = (reach[i] | reach[i] << value) & ((1 << nums[i] + 1) - 1)
                if reach[i] >> nums[i] & 1:
                    waiting.discard(i)
        if not waiting:
            return used
    return -1
