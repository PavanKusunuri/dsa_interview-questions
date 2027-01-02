from bisect import bisect_left
from heapq import heappush, heappop

def earliest_second_to_mark_indices(nums: list[int], changeIndices: list[int]) -> int:
    first = {}
    for second, index in enumerate(changeIndices):
        first.setdefault(index - 1, second)
    everything = sum(nums) + len(nums)

    def possible(t):
        heap = []
        spare = saved = 0
        for second in range(t - 1, -1, -1):
            i = changeIndices[second] - 1
            if first[i] != second or not nums[i]:
                spare += 1
                continue
            heappush(heap, nums[i])
            saved += nums[i] + 1
            if spare:
                spare -= 1
            else:
                saved -= heappop(heap) + 1
                spare += 1
        return spare >= everything - saved

    at = bisect_left(range(1, len(changeIndices) + 1), True, key=possible)
    return at + 1 if at < len(changeIndices) else -1
