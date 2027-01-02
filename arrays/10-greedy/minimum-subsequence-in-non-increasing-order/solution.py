def min_subsequence(nums: list[int]) -> list[int]:
    total, taken, result = sum(nums), 0, []
    for x in sorted(nums, reverse=True):
        result.append(x)
        taken += x
        if taken * 2 > total:
            break
    return result
