def find_valid_elements(nums: list[int]) -> list[int]:
    after = [0] * len(nums)
    for i in range(len(nums) - 2, -1, -1):
        after[i] = max(after[i + 1], nums[i + 1])
    before = 0
    result = []
    for x, right in zip(nums, after):
        if x > before or x > right:
            result.append(x)
        before = max(before, x)
    return result
