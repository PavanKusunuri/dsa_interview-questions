def count_suffix(nums: list[int], target: list[int]) -> int:
    if sorted(nums) != sorted(target):
        return 0
    n = len(nums)
    same = 0
    while same < n and nums[same] == target[same]:
        same += 1
    start = n - 1
    while start and target[start - 1] >= target[start]:
        start -= 1
    return max(0, min(same, n - 1) - start + 1)
