def min_bitwise_array(nums: list[int]) -> list[int]:
    result = []
    for p in nums:
        low = ~p & (p + 1)
        result.append(-1 if p == 2 else p - low // 2)
    return result
