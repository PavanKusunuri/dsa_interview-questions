from bisect import bisect_right, insort

def result_array(nums: list[int]) -> list[int]:
    arrays = [[nums[0]], [nums[1]]]
    ordered = [[nums[0]], [nums[1]]]
    for x in nums[2:]:
        greater = [len(s) - bisect_right(s, x) for s in ordered]
        if greater[0] != greater[1]:
            side = 0 if greater[0] > greater[1] else 1
        else:
            side = 0 if len(arrays[0]) <= len(arrays[1]) else 1
        arrays[side].append(x)
        insort(ordered[side], x)
    return arrays[0] + arrays[1]
