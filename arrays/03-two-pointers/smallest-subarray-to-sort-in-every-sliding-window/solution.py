from math import inf

def min_subarray_sort(nums, k):
    def length(window):
        high, low = -inf, inf
        end, start = -1, 0
        for i, x in enumerate(window):
            if x < high:
                end = i
            high = max(high, x)
        for i in range(k - 1, -1, -1):
            if window[i] > low:
                start = i
            low = min(low, window[i])
        return end - start + 1 if end >= 0 else 0

    return [length(nums[i:i + k]) for i in range(len(nums) - k + 1)]
