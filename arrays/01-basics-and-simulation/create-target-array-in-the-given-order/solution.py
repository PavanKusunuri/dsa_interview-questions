def create_target_array(nums: list[int], index: list[int]) -> list[int]:
    result = []
    for x, i in zip(nums, index):
        result.insert(i, x)
    return result
