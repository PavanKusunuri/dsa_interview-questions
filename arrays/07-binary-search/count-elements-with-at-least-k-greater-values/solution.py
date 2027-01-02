from bisect import bisect_left

def count_elements(nums: list[int], k: int) -> int:
    if not k:
        return len(nums)
    s = sorted(nums)
    return bisect_left(s, s[-k])
