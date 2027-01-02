from collections import Counter

def subarrays_with_k_distinct(nums: list[int], k: int) -> int:
    def at_most(limit):
        count, left, total = Counter(), 0, 0
        for right, x in enumerate(nums):
            if not count[x]:
                limit -= 1
            count[x] += 1
            while limit < 0:
                count[nums[left]] -= 1
                if not count[nums[left]]:
                    limit += 1
                left += 1
            total += right - left + 1
        return total

    return at_most(k) - at_most(k - 1)
