from bisect import bisect_left

def earliest_second_to_mark_indices(nums: list[int], changeIndices: list[int]) -> int:
    def possible(t):
        last = {index: second for second, index in enumerate(changeIndices[:t])}
        if len(last) < len(nums):
            return False
        spare = 0
        for second, index in enumerate(changeIndices[:t]):
            if last[index] == second:
                spare -= nums[index - 1]
                if spare < 0:
                    return False
            else:
                spare += 1
        return True

    at = bisect_left(range(1, len(changeIndices) + 1), True, key=possible)
    return at + 1 if at < len(changeIndices) else -1
