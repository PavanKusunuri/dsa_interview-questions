from collections import Counter

def count_complete_subarrays(nums: list[int]) -> int:
    need = len(set(nums))
    window = Counter()
    left = total = 0
    for x in nums:
        window[x] += 1
        while len(window) == need:
            window[nums[left]] -= 1
            if not window[nums[left]]:
                del window[nums[left]]
            left += 1
        total += left
    return total
