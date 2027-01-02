def num_subarray_bounded_max(nums: list[int], left: int, right: int) -> int:
    total, too_big, inside = 0, -1, -1
    for i, x in enumerate(nums):
        if x > right:
            too_big = i
        if x >= left:
            inside = i
        total += inside - too_big
    return total
