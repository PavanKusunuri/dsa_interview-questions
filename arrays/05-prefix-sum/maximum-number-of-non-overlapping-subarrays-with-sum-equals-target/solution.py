def max_non_overlapping(nums: list[int], target: int) -> int:
    seen, prefix, count = {0}, 0, 0
    for x in nums:
        prefix += x
        if prefix - target in seen:
            count += 1
            seen = set()
        seen.add(prefix)
    return count
