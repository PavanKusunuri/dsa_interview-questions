def distinct_difference_array(nums: list[int]) -> list[int]:
    suffix, seen = [0], set()
    for x in reversed(nums):
        seen.add(x)
        suffix.append(len(seen))
    suffix.reverse()
    result, seen = [], set()
    for i, x in enumerate(nums):
        seen.add(x)
        result.append(len(seen) - suffix[i + 1])
    return result
