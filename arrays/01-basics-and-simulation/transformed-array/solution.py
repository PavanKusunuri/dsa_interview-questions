def construct_transformed_array(nums: list[int]) -> list[int]:
    return [nums[(i + x) % len(nums)] for i, x in enumerate(nums)]
