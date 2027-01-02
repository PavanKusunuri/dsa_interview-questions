def subsequence_count(nums):
    if not any(x % 2 for x in nums):
        return 0
    return pow(2, len(nums) - 1, 10**9 + 7)
