def limit_occurrences(nums: list[int], k: int) -> list[int]:
    result = []
    for x in nums:
        if len(result) < k or result[-k] != x:
            result.append(x)
    return result
