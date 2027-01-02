def min_zero_array(nums: list[int], queries: list[list[int]]) -> int:
    difference = [0] * (len(nums) + 1)
    used = cover = 0
    for i, x in enumerate(nums):
        cover += difference[i]
        while cover < x:
            if used == len(queries):
                return -1
            left, right, value = queries[used]
            used += 1
            if right >= i:
                difference[max(left, i)] += value
                difference[right + 1] -= value
                if left <= i:
                    cover += value
    return used
