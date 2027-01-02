def contains_nearby_almost_duplicate(nums: list[int], index_diff: int, value_diff: int) -> bool:
    width = value_diff + 1
    buckets = {}
    for i, x in enumerate(nums):
        key = x // width
        for near in (key - 1, key, key + 1):
            if near in buckets and abs(buckets[near] - x) <= value_diff:
                return True
        buckets[key] = x
        if i >= index_diff:
            del buckets[nums[i - index_diff] // width]
    return False
