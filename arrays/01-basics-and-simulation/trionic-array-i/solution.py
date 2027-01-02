def is_trionic(nums: list[int]) -> bool:
    i, n = 0, len(nums)
    ends = []
    for sign in (1, -1, 1):
        while i + 1 < n and (nums[i + 1] - nums[i]) * sign > 0:
            i += 1
        ends.append(i)
    p, q, last = ends
    return 0 < p < q < last == n - 1
