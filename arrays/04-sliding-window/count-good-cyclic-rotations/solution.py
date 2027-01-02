def count_good_rotations(nums: list[int]) -> int:
    n, total = len(nums), sum(nums)
    window = sum(nums[:n // 2])
    good = 0
    for i in range(n):
        good += 2 * window > total
        window += nums[(i + n // 2) % n] - nums[i]
    return good
