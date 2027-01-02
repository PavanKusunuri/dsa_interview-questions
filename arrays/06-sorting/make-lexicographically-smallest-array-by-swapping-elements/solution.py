def lexicographically_smallest_array(nums: list[int], limit: int) -> list[int]:
    order = sorted(range(len(nums)), key=nums.__getitem__)
    result = [0] * len(nums)
    start = 0
    for end in range(1, len(order) + 1):
        if end == len(order) or nums[order[end]] - nums[order[end - 1]] > limit:
            group = order[start:end]
            for i, source in zip(sorted(group), group):
                result[i] = nums[source]
            start = end
    return result
