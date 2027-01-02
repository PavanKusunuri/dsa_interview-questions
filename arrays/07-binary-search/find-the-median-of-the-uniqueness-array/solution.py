from collections import Counter

def median_of_uniqueness_array(nums: list[int]) -> int:
    n = len(nums)
    half = (n * (n + 1) // 2 + 1) // 2

    def at_most(d):
        count = Counter()
        left = total = 0
        for right, x in enumerate(nums):
            count[x] += 1
            while len(count) > d:
                old = nums[left]
                count[old] -= 1
                if not count[old]:
                    del count[old]
                left += 1
            total += right - left + 1
        return total

    low, high = 1, len(set(nums))
    while low < high:
        mid = (low + high) // 2
        if at_most(mid) >= half:
            high = mid
        else:
            low = mid + 1
    return low
