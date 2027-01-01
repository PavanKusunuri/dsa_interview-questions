def smallest_trimmed_numbers(nums: list[str], queries: list[list[int]]) -> list[int]:
    return [sorted((x[-trim:], i) for i, x in enumerate(nums))[k - 1][1] for k, trim in queries]
