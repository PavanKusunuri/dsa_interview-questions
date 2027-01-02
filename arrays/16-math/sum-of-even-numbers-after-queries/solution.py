def sum_even_after_queries(nums: list[int], queries: list[list[int]]) -> list[int]:
    total = sum(x for x in nums if x % 2 == 0)
    result = []
    for value, i in queries:
        if nums[i] % 2 == 0:
            total -= nums[i]
        nums[i] += value
        if nums[i] % 2 == 0:
            total += nums[i]
        result.append(total)
    return result
