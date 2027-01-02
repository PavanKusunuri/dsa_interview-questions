def min_array_sum(nums: list[int]) -> int:
    top = max(nums)
    smallest = [0] * (top + 1)
    for d in sorted(set(nums)):
        for m in range(d, top + 1, d):
            if not smallest[m]:
                smallest[m] = d
    return sum(smallest[x] for x in nums)
