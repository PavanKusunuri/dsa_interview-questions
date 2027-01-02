def valid_partition(nums: list[int]) -> bool:
    n = len(nums)
    ok = [True] + [False] * n
    for i in range(2, n + 1):
        a = nums[i - 1]
        two = a == nums[i - 2]
        three = i >= 3 and (a == nums[i - 2] == nums[i - 3]
                            or a - 1 == nums[i - 2] and a - 2 == nums[i - 3])
        ok[i] = bool(two and ok[i - 2] or three and ok[i - 3])
    return ok[n]
