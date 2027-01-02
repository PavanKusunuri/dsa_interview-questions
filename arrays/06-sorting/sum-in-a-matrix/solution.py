def matrix_sum(nums: list[list[int]]) -> int:
    return sum(map(max, zip(*(sorted(row) for row in nums))))
