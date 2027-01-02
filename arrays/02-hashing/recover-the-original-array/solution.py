from collections import Counter

def recover_array(nums: list[int]) -> list[int]:
    nums = sorted(nums)
    for high in nums[1:]:
        gap = high - nums[0]
        if gap == 0 or gap % 2:
            continue
        left = Counter(nums)
        original = []
        for x in nums:
            if left[x]:
                if not left[x + gap]:
                    break
                left[x] -= 1
                left[x + gap] -= 1
                original.append(x + gap // 2)
        else:
            return original
    return []
