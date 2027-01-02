def get_subarray_beauty(nums: list[int], k: int, x: int) -> list[int]:
    count = [0] * 101
    result = []
    for i, v in enumerate(nums):
        count[v + 50] += 1
        if i >= k:
            count[nums[i - k] + 50] -= 1
        if i >= k - 1:
            seen, beauty = 0, 0
            for value in range(-50, 0):
                seen += count[value + 50]
                if seen >= x:
                    beauty = value
                    break
            result.append(beauty)
    return result
