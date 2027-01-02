def subsequence_sum_or(nums):
    result = prefix = 0
    for x in nums:
        prefix += x
        result |= x | prefix
    return result
